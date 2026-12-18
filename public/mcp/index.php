<?php
/*
 * 우리기획 디자인 시스템 MCP (읽기 전용, 무상태 Streamable HTTP)
 * 주소: https://design.doweb.kr/mcp/   연결: claude mcp add --transport http woori-design https://design.doweb.kr/mcp/
 *
 * - 데이터는 사이트 빌드에 들어 있는 ../ds/index.json · ../ds/<slug>/manifest.json · components/*.html 만 읽는다
 *   (생성: npm run ds:package). DB·파일 쓰기·외부 요청 없음
 * - 요청 값은 파일 경로에 쓰지 않는다. slug·요소 id 는 목록에 있는 값만 받는다
 * - PHP 5.6 호환 (?? · 타입 선언 · 화살표 함수 쓰지 않음)
 * - 프로토콜: initialize 로 여는 2024-11-05 ~ 2025-11-25, 핸드셰이크 없는 2026-07-28(server/discover) 둘 다 받는다
 */

define('MAX_BODY', 1048576);
define('DS_DIR', dirname(__FILE__) . '/../ds');
define('SERVER_NAME', 'woori-design');
define('SERVER_TITLE', '우리기획 디자인 시스템');

$LEGACY_VERSIONS = array('2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05');
$MODERN_VERSIONS = array('2026-07-28');

$INSTRUCTIONS = "우리기획 사내 디자인 시스템을 원본과 동일하게 입히는 도구입니다.\n"
  . "1) 작업 전에 반드시 list_design_systems 로 목록을 받아 사용자에게 보여 주고(이름·유형·미리보기 주소) 스타일을 고르게 하세요. 사용자가 목록에 있는 스타일 이름을 이미 말했으면 그 스타일로 진행하세요(작업자가 고른 것). 이름을 말하지 않았으면 목록이 하나뿐이어도 보여 주고 '이 스타일로 할까요?' 라고 확인받은 뒤 진행하세요. 임의로 고르지 마세요.\n"
  . "2) get_design_system 의 questions 중 아직 정해지지 않은 것을 사용자에게 물어보세요 (새 화면/기존 화면 입히기, 대상, 다크 모드, 강조색 등).\n"
  . "3) get_install 이 주는 파일을 curl 등으로 원본 그대로 내려받고 sha256 이 같은지 확인하세요. 받은 폴더 그대로 두고 상대 경로로 연결하세요. CSS 내용을 옮겨 적거나 고치지 말고, HTML 에 넣거나(base64 포함) 사이트 주소를 직접 연결하지도 마세요. 한 파일 요청이면 먼저 물어보세요.\n"
  . "4) get_component 의 HTML 예시 마크업·클래스대로 화면을 만들거나 기존 화면의 요소를 바꾸세요. 새 CSS·색·px 간격을 쓰지 마세요.\n"
  . "5) get_reference 의 기준 캡처와 같은 크기로 결과를 찍어 비교하고, 다르면 마크업을 고친 뒤 결과를 보고하세요.\n"
  . "전체 절차는 프롬프트 apply_design 에 있습니다.";

/* ---------- HTTP ---------- */

function send_json($status, $payload) {
  http_response_code($status);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
  exit;
}

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id, Mcp-Method, Mcp-Name, Authorization');
header('Cache-Control: no-store');

$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
  http_response_code(405);
  header('Allow: POST, OPTIONS');
  header('Content-Type: text/plain; charset=utf-8');
  echo SERVER_TITLE . " MCP 입니다. POST 만 받습니다.\n연결: claude mcp add --transport http woori-design https://design.doweb.kr/mcp/\n";
  exit;
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || strlen($raw) > MAX_BODY) send_json(413, rpc_error_payload(null, -32600, '요청이 너무 큽니다.'));
$msg = json_decode($raw, true);
if (!is_array($msg) || !isset($msg['jsonrpc']) || $msg['jsonrpc'] !== '2.0') {
  send_json(400, rpc_error_payload(null, -32700, 'JSON-RPC 2.0 메시지 하나를 보내 주세요.'));
}

$id = array_key_exists('id', $msg) ? $msg['id'] : null;
$rpcMethod = isset($msg['method']) ? $msg['method'] : null;
$params = (isset($msg['params']) && is_array($msg['params'])) ? $msg['params'] : array();

// 알림(id 없음)이나 클라이언트의 응답은 받고 끝낸다
if (!is_string($rpcMethod) || !array_key_exists('id', $msg)) { http_response_code(202); exit; }

$isModern = is_modern($params);

try {
  $result = dispatch($rpcMethod, $params, $isModern);
  if ($isModern) {
    $result['resultType'] = 'complete';
    $result['_meta'] = array('io.modelcontextprotocol/serverInfo' => server_info());
  }
  send_json(200, array('jsonrpc' => '2.0', 'id' => $id, 'result' => $result));
} catch (RpcFailure $e) {
  send_json($e->httpStatus, rpc_error_payload($id, $e->rpcCode, $e->getMessage(), $e->data));
} catch (Exception $e) {
  send_json(500, rpc_error_payload($id, -32603, '서버 오류가 났습니다.'));
}

/* ---------- JSON-RPC ---------- */

class RpcFailure extends Exception {
  public $rpcCode; public $httpStatus; public $data;
  public function __construct($rpcCode, $message, $httpStatus = 200, $data = null) {
    parent::__construct($message);
    $this->rpcCode = $rpcCode; $this->httpStatus = $httpStatus; $this->data = $data;
  }
}

function rpc_error_payload($id, $code, $message, $data = null) {
  $err = array('code' => $code, 'message' => $message);
  if ($data !== null) $err['data'] = $data;
  return array('jsonrpc' => '2.0', 'id' => $id, 'error' => $err);
}

function server_info() {
  $index = load_index();
  $version = isset($index['generatedAt']) ? substr(preg_replace('/[^0-9]/', '', $index['generatedAt']), 0, 12) : '0';
  return array('name' => SERVER_NAME, 'title' => SERVER_TITLE, 'version' => '1.0.' . $version);
}

function is_modern($params) {
  global $MODERN_VERSIONS;
  $header = isset($_SERVER['HTTP_MCP_PROTOCOL_VERSION']) ? $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] : null;
  if ($header !== null && in_array($header, $MODERN_VERSIONS, true)) return true;
  return isset($params['_meta']['io.modelcontextprotocol/protocolVersion']);
}

function dispatch($method, $params, $isModern) {
  global $LEGACY_VERSIONS, $MODERN_VERSIONS, $INSTRUCTIONS;
  $caps = array('tools' => new stdClass(), 'prompts' => new stdClass());
  switch ($method) {
    case 'initialize':
      $requested = isset($params['protocolVersion']) ? $params['protocolVersion'] : '';
      $version = in_array($requested, $LEGACY_VERSIONS, true) ? $requested : $LEGACY_VERSIONS[0];
      return array('protocolVersion' => $version, 'capabilities' => $caps, 'serverInfo' => server_info(), 'instructions' => $INSTRUCTIONS);
    case 'server/discover':
      return array('supportedVersions' => array_merge($MODERN_VERSIONS, $LEGACY_VERSIONS), 'capabilities' => $caps, 'instructions' => $INSTRUCTIONS);
    case 'ping':
      return new ArrayObject();
    case 'tools/list':
      return array('tools' => tool_definitions());
    case 'tools/call':
      $name = isset($params['name']) ? $params['name'] : null;
      $args = (isset($params['arguments']) && is_array($params['arguments'])) ? $params['arguments'] : array();
      return call_tool($name, $args);
    case 'prompts/list':
      return array('prompts' => prompt_definitions());
    case 'prompts/get':
      $name = isset($params['name']) ? $params['name'] : null;
      $args = (isset($params['arguments']) && is_array($params['arguments'])) ? $params['arguments'] : array();
      return get_prompt($name, $args);
    case 'resources/list':
      return array('resources' => array());
    case 'resources/templates/list':
      return array('resourceTemplates' => array());
  }
  throw new RpcFailure(-32601, '없는 메서드입니다: ' . $method, $isModern ? 404 : 200);
}

/* ---------- 데이터 ---------- */

function load_json_file($path) {
  if (!is_file($path)) return null;
  $data = json_decode(file_get_contents($path), true);
  return is_array($data) ? $data : null;
}

function load_index() {
  static $index = null;
  if ($index === null) {
    $index = load_json_file(DS_DIR . '/index.json');
    if ($index === null) $index = array('systems' => array());
  }
  return $index;
}

function known_slugs() {
  $index = load_index();
  $slugs = array();
  foreach ($index['systems'] as $s) $slugs[] = $s['slug'];
  return $slugs;
}

/** 목록에 있는 slug 만 받는다. 없거나 틀리면 고르게 하라는 안내와 함께 실패 */
function require_system($args) {
  $slug = isset($args['slug']) ? (string) $args['slug'] : '';
  $slugs = known_slugs();
  if ($slug === '' || !in_array($slug, $slugs, true)) {
    throw new RpcFailure(-32602, ($slug === '' ? 'slug 가 없습니다. ' : '없는 디자인 시스템입니다: ' . $slug . '. ')
      . '먼저 list_design_systems 로 목록을 받아 사용자에게 고르게 한 뒤 그 slug 로 다시 부르세요.', 200, array('available' => $slugs));
  }
  $manifest = load_json_file(DS_DIR . '/' . $slug . '/manifest.json');
  if ($manifest === null) throw new RpcFailure(-32603, $slug . ' 패키지를 읽지 못했습니다.');
  return $manifest;
}

function tool_result($text, $structured) {
  return array(
    'content' => array(array('type' => 'text', 'text' => $text)),
    'structuredContent' => $structured,
  );
}

function tool_error($text) {
  return array('content' => array(array('type' => 'text', 'text' => $text)), 'isError' => true);
}

/* ---------- 도구 ---------- */

function slug_schema() {
  return array('type' => 'string', 'description' => '디자인 시스템 id (list_design_systems 의 slug). 사용자가 고른 것을 넣는다');
}

function tool_definitions() {
  $ro = array('readOnlyHint' => true, 'openWorldHint' => false);
  return array(
    array(
      'name' => 'list_design_systems',
      'title' => '디자인 시스템 목록',
      'description' => '등록된 우리기획 디자인 시스템 목록(slug·이름·유형·한 줄 소개·미리보기 주소·버전). 작업을 시작할 때 가장 먼저 부른다. 사용자가 스타일 이름을 말하지 않았으면 결과를 보여 주며 하나를 고르게(확인받게) 한다.',
      'inputSchema' => array('type' => 'object', 'properties' => new stdClass(), 'additionalProperties' => false),
      'annotations' => $ro,
    ),
    array(
      'name' => 'get_design_system',
      'title' => '디자인 시스템 규칙·질문·요소 목록',
      'description' => '고른 디자인 시스템의 지켜야 할 규칙, 사용자에게 물어볼 질문, 요소(견본 카드) 목록, 토큰 표, 강조색 바꾸는 법. 파일을 넣기 전에 읽는다.',
      'inputSchema' => array('type' => 'object', 'properties' => array('slug' => slug_schema()), 'required' => array('slug'), 'additionalProperties' => false),
      'annotations' => $ro,
    ),
    array(
      'name' => 'get_install',
      'title' => '넣을 파일과 넣는 방법',
      'description' => '프로젝트에 넣을 원본 파일의 다운로드 주소·sha256·바이트 수와 기술별 넣는 단계. 파일은 반드시 내려받아 그대로 두고(옮겨 적지 말 것) sha256 이 같은지 확인한다. stack: css(어느 기술이든, 기본) | react(React 19 요소까지).',
      'inputSchema' => array('type' => 'object', 'properties' => array(
        'slug' => slug_schema(),
        'stack' => array('type' => 'string', 'enum' => array('css', 'react'), 'description' => 'css = PHP·워드프레스·HTML 등 어느 기술이든 / react = React 요소 원본까지'),
      ), 'required' => array('slug'), 'additionalProperties' => false),
      'annotations' => $ro,
    ),
    array(
      'name' => 'get_component',
      'title' => '요소 HTML 예시',
      'description' => '요소(견본 카드)를 실제로 그린 HTML. 이 마크업·클래스·토큰 변수를 그대로 쓴다. id 를 비우면 요소 목록을 돌려준다. 예: shell(관리자 틀), table(표·도구 줄·페이지 넘김), buttons, forms, badges, feedback, metric-cards, overlay(모달), drawer, layout.',
      'inputSchema' => array('type' => 'object', 'properties' => array(
        'slug' => slug_schema(),
        'id' => array('type' => 'string', 'description' => '요소 id (get_design_system 의 components[].id)'),
      ), 'required' => array('slug'), 'additionalProperties' => false),
      'annotations' => $ro,
    ),
    array(
      'name' => 'get_reference',
      'title' => '기준 캡처',
      'description' => '결과가 원본과 같은지 비교할 기준 캡처(PNG, 무손실) 주소와 찍는 조건(뷰포트·테마). 만든 화면을 같은 크기·같은 테마로 찍어 비교하고, 다르면 마크업을 고친다.',
      'inputSchema' => array('type' => 'object', 'properties' => array(
        'slug' => slug_schema(),
        'id' => array('type' => 'string', 'description' => '요소 id. 비우면 전체'),
      ), 'required' => array('slug'), 'additionalProperties' => false),
      'annotations' => $ro,
    ),
  );
}

function call_tool($name, $args) {
  try {
    switch ($name) {
      case 'list_design_systems': return tool_list_systems();
      case 'get_design_system': return tool_get_system($args);
      case 'get_install': return tool_get_install($args);
      case 'get_component': return tool_get_component($args);
      case 'get_reference': return tool_get_reference($args);
    }
  } catch (RpcFailure $e) {
    // 도구 실행 오류는 isError 결과로 돌려 AI 가 읽고 고치게 한다
    return tool_error($e->getMessage() . ($e->data ? "\n가능한 값: " . implode(', ', $e->data['available']) : ''));
  }
  throw new RpcFailure(-32602, '없는 도구입니다: ' . $name);
}

function tool_list_systems() {
  $index = load_index();
  $lines = array('등록된 디자인 시스템입니다. 사용자에게 보여 주고 하나를 고르게 하세요.', '');
  foreach ($index['systems'] as $i => $s) {
    $lines[] = ($i + 1) . '. ' . $s['name'] . ' (slug: ' . $s['slug'] . ', 유형: ' . $s['category'] . ')';
    $lines[] = '   ' . $s['summary'];
    $lines[] = '   미리보기: ' . $s['site'];
  }
  if (!count($index['systems'])) $lines[] = '(아직 MCP 로 제공되는 디자인 시스템이 없습니다)';
  // 비대화 실행(예: codex exec)에서도 임의로 고르고 진행하지 않도록 멈춤 지시를 결과 안에 둔다 (#15)
  $lines[] = '';
  $lines[] = '[다음 행동] 사용자가 이 목록에 있는 스타일 이름을 이미 말했으면 그 스타일로 진행하세요. 말하지 않았으면 여기서 멈추고, 위 목록을 사용자에게 보여 주며 "어느 스타일로 할까요?" 라고 물어보세요(목록이 하나뿐이어도 "이 스타일로 할까요?" 라고 확인).';
  $lines[] = '이름을 말하지 않은 경우 답을 받기 전에는 get_design_system·get_install·get_component 를 부르거나 파일·화면을 만들지 마세요. 답을 받을 수 없는 실행이라면 목록과 질문으로 응답을 끝내세요.';
  return tool_result(implode("\n", $lines), array('systems' => $index['systems']));
}

function tool_get_system($args) {
  $m = require_system($args);
  $lines = array($m['name'] . ' (버전 ' . $m['version'] . ')', $m['summary'], '미리보기: ' . $m['site'], '', '(사용자가 이 스타일 이름을 말했거나 목록에서 고른 경우에만 이어서 진행하세요. 아니면 멈추고 list_design_systems 목록을 보여 주며 물어보세요.)', '', '## 규칙');
  foreach ($m['rules'] as $r) $lines[] = '- ' . $r;
  $lines[] = '- 강조색: ' . $m['accent']['how'];
  $lines[] = '- 아이콘: ' . $m['icons']['name'] . ' — ' . $m['icons']['usage'];
  $lines[] = '';
  $lines[] = '## 사용자에게 물어볼 것 (아직 정해지지 않은 것만)';
  foreach ($m['questions'] as $q) {
    $lines[] = '- ' . $q['ask'] . (isset($q['options']) ? ' [' . implode(' / ', $q['options']) . ']' : '');
  }
  $lines[] = '';
  $lines[] = '## 요소 (get_component 의 id)';
  foreach ($m['components'] as $c) $lines[] = '- ' . $c['id'] . ' — ' . $c['name'] . ($c['subtitle'] !== '' ? ': ' . $c['subtitle'] : '');
  $lines[] = '';
  $lines[] = '요소·속성·토큰 표: ' . $m['componentsTable'];
  $structured = $m;
  unset($structured['install']);
  return tool_result(implode("\n", $lines), $structured);
}

function tool_get_install($args) {
  $m = require_system($args);
  $stack = isset($args['stack']) ? (string) $args['stack'] : 'css';
  if (!isset($m['install'][$stack])) $stack = 'css';
  $spec = $m['install'][$stack];
  $lines = array($m['name'] . ' — ' . $spec['label'] . ' (버전 ' . $m['version'] . ')', '', '## 넣는 단계');
  foreach ($spec['steps'] as $i => $step) $lines[] = ($i + 1) . '. ' . $step;
  $lines[] = '';
  $lines[] = '아이콘 CSS: ' . $m['icons']['css'];
  $lines[] = '강조색: ' . $m['accent']['how'];
  $lines[] = '';
  $lines[] = '## 파일 (경로 · sha256 · 주소) — 내려받아 그대로 두고 sha256 을 확인한다';
  foreach ($spec['files'] as $f) $lines[] = '- ' . $f['path'] . '  ' . $f['sha256'] . '  ' . $f['url'];
  $lines[] = '';
  $lines[] = '예: curl -fsSL --create-dirs -o "<대상폴더>/<경로>" "<주소>"  후  sha256sum(또는 shasum -a 256 / certutil -hashfile <파일> SHA256)으로 비교';
  $lines[] = 'curl 이 막히면 PowerShell(Invoke-WebRequest)·Node(fetch) 로 받아도 됩니다. 모두 실패하면 멈추고 사용자에게 알리세요.';
  // 규칙 글보다 도구 결과 안의 행동 지시가 더 잘 지켜진다 — "HTML 파일 하나로" 요청에 CSS·글꼴을 HTML 에 넣던 문제 (#32)
  $lines[] = '';
  $lines[] = '[다음 행동] 위 파일을 받은 폴더 구조 그대로 프로젝트 안에 두고 상대 경로로 연결하세요. 사용자가 "HTML 파일 하나로"처럼 한 파일을 요청했더라도 CSS 를 <style> 에 옮겨 붙이거나 글꼴·이미지를 base64 로 HTML 에 넣지 마세요(디자인 시스템이 바뀌어도 반영되지 않습니다). 사이트 주소(design.doweb.kr)를 화면에 직접 연결하지도 마세요.';
  $lines[] = '한 파일 요청이라 폴더를 둘 수 없다면 여기서 멈추고 "디자인 파일은 폴더로 함께 두어야 합니다. HTML 옆에 디자인 폴더를 두어도 될까요?" 라고 물어보세요. 답을 받을 수 없는 실행이라면 파일을 만들지 말고 이 질문으로 응답을 끝내세요.';
  return tool_result(implode("\n", $lines), array('slug' => $m['slug'], 'version' => $m['version'], 'stack' => $stack, 'install' => $spec, 'icons' => $m['icons'], 'accent' => $m['accent'], 'rootClass' => $m['rootClass']));
}

function find_component($m, $id) {
  foreach ($m['components'] as $c) if ($c['id'] === $id) return $c;
  return null;
}

function component_ids($m) {
  $ids = array();
  foreach ($m['components'] as $c) $ids[] = $c['id'];
  return $ids;
}

function tool_get_component($args) {
  $m = require_system($args);
  $id = isset($args['id']) ? (string) $args['id'] : '';
  if ($id === '') {
    $list = array();
    foreach ($m['components'] as $c) $list[] = '- ' . $c['id'] . ' — ' . $c['name'];
    return tool_result("요소 목록입니다. id 를 넣어 다시 부르세요.\n" . implode("\n", $list), array('components' => component_ids($m)));
  }
  $c = find_component($m, $id);
  if ($c === null) return tool_error('없는 요소입니다: ' . $id . "\n가능한 값: " . implode(', ', component_ids($m)));
  // 경로는 목록에서 찾은 id 로만 만든다 (요청 값을 그대로 쓰지 않음)
  $html = @file_get_contents(DS_DIR . '/' . $m['slug'] . '/components/' . $c['id'] . '.html');
  if ($html === false) return tool_error($c['id'] . ' 예시를 읽지 못했습니다.');
  $text = '## ' . $m['name'] . ' · ' . $c['name'] . "\n" . $c['subtitle'] . "\n"
    . '바깥을 <div class="' . $m['rootClass'] . '"> 로 감싸고 진입 CSS·아이콘 CSS 를 연결해야 같은 모양이 됩니다. 마크업·클래스·style 의 토큰 변수를 그대로 쓰세요. '
    . '맨 바깥 padding 상자는 견본 카드 여백이므로 화면에서는 빼도 됩니다.' . "\n"
    . '기준 캡처: ' . implode(' · ', array_values($c['reference'])) . ' (' . $c['viewport']['width'] . 'x' . $c['viewport']['height'] . ")\n\n```html\n" . trim($html) . "\n```";
  return tool_result($text, array('id' => $c['id'], 'name' => $c['name'], 'html' => $html, 'reference' => $c['reference'], 'viewport' => $c['viewport'], 'preview' => $c['preview']));
}

function tool_get_reference($args) {
  $m = require_system($args);
  $id = isset($args['id']) ? (string) $args['id'] : '';
  $items = array();
  foreach ($m['components'] as $c) if ($id === '' || $c['id'] === $id) $items[] = $c;
  if (!count($items)) return tool_error('없는 요소입니다: ' . $id . "\n가능한 값: " . implode(', ', component_ids($m)));
  $lines = array('기준 캡처 (PNG, deviceScaleFactor 1). 같은 뷰포트·같은 테마(<html data-theme="dark"> 여부)로 결과를 찍어 비교하세요.', '');
  $out = array();
  foreach ($items as $c) {
    $lines[] = '- ' . $c['id'] . ' (' . $c['viewport']['width'] . 'x' . $c['viewport']['height'] . '): ' . implode(' · ', array_map('ref_line', array_keys($c['reference']), array_values($c['reference'])));
    $out[] = array('id' => $c['id'], 'viewport' => $c['viewport'], 'reference' => $c['reference']);
  }
  $lines[] = '';
  $lines[] = '비교 기준: 글자·데이터가 다른 곳 말고 색·간격·모양·둥글기·글꼴이 다르면 마크업(클래스 누락, 기존 CSS 간섭)을 고친다.';
  $lines[] = '허용: 라디오·체크박스 같은 브라우저 기본 입력 요소의 가장자리는 찍을 때마다 몇 픽셀(전체의 0.1% 이하) 달라질 수 있다.';
  return tool_result(implode("\n", $lines), array('slug' => $m['slug'], 'references' => $out));
}

function ref_line($theme, $url) { return $theme . ' ' . $url; }

/* ---------- 프롬프트 ---------- */

function prompt_definitions() {
  return array(array(
    'name' => 'apply_design',
    'title' => '우리기획 디자인 입히기',
    'description' => '디자인 시스템을 골라 원본 그대로 넣고, 새 화면을 만들거나 기존 화면에 입힌 뒤 기준 캡처와 비교하는 절차',
    'arguments' => array(
      array('name' => 'task', 'description' => '할 일 (예: 회원 목록 화면 만들기, member/list.php 에 입히기)', 'required' => false),
      array('name' => 'slug', 'description' => '디자인 시스템 id. 비우면 목록에서 고르게 함', 'required' => false),
    ),
  ));
}

function get_prompt($name, $args) {
  if ($name !== 'apply_design') throw new RpcFailure(-32602, '없는 프롬프트입니다: ' . $name);
  $task = isset($args['task']) && $args['task'] !== '' ? $args['task'] : '(사용자에게 물어보기)';
  $slug = isset($args['slug']) && $args['slug'] !== '' ? $args['slug'] : '';
  $text = "우리기획 디자인 시스템으로 작업합니다. 할 일: " . $task . "\n\n"
    . "아래 순서를 지키세요. 각 단계 결과를 짧게 알리세요.\n"
    . "1. 고르기 — " . "list_design_systems 로 목록을 받아 이름·유형·미리보기 주소를 보여 주고 사용자에게 하나를 고르게 하세요. " . ($slug !== '' ? "사용자가 '" . $slug . "' 를 골랐습니다. 목록에 있으면 그대로 진행하세요." : "임의로 고르지 마세요. 목록이 하나뿐이어도 보여 주고 확인받으세요. 사용자의 답을 받은 뒤에만 2단계로 넘어가세요. 답을 받을 수 없는 실행이면 목록과 질문으로 응답을 끝내세요.") . "\n"
    . "2. 질문 — get_design_system 을 읽고, questions 중 아직 정해지지 않은 것(새 화면/기존 화면, 대상, 프로젝트 기술, 다크 모드, 강조색)을 사용자에게 한 번에 물어보세요. 프로젝트 기술은 파일을 보고 판단할 수 있으면 묻지 않아도 됩니다.\n"
    . "3. 넣기 — get_install(stack: React 19 프로젝트면 react, 그 밖에는 css)의 파일을 폴더 구조 그대로 내려받고 sha256 을 모두 확인하세요. 다르면 다시 받으세요. 받은 폴더를 프로젝트에 두고 상대 경로로 연결하세요. CSS 를 옮겨 적거나 고치지 말고, HTML 에 넣거나(base64 포함) 사이트 주소를 직접 연결하지 마세요. '파일 하나로' 같은 요청이면 먼저 물어보세요. 진입 CSS·아이콘 CSS 를 연결하고 바깥에 rootClass 를 붙이세요. 강조색이 있으면 accent 방법대로 두 값만 덮으세요.\n"
    . "4. 만들기/입히기 — 필요한 요소마다 get_component 로 예시를 받아 그 마크업·클래스·토큰 변수를 그대로 쓰세요. 기존 화면이면 버튼·입력·표·카드·배지·탭·모달 등을 찾아 예시 마크업으로 바꾸고, 기존 스타일이 덮으면 기존 규칙의 범위를 줄이세요. 새 CSS·색 코드·px 간격을 쓰지 마세요.\n"
    . "5. 확인 — get_reference 의 기준 캡처와 같은 뷰포트·테마로 결과(또는 같은 요소를 담은 시험 페이지)를 찍어 비교하세요. 색·간격·모양·글꼴이 다르면 고치고 다시 찍으세요. 글자·데이터 차이는 괜찮습니다.\n"
    . "6. 보고 — 고른 디자인 시스템과 버전, 넣은 파일(체크섬 확인 결과), 바꾼 파일, 비교 결과(같음/다른 곳)를 알려 주세요.";
  return array(
    'description' => '우리기획 디자인 입히기',
    'messages' => array(array('role' => 'user', 'content' => array('type' => 'text', 'text' => $text))),
  );
}
