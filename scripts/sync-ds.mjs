// 우리기획_문서(원본)의 디자인 시스템 폴더를 public/catalog/<slug>/ 로 가져온다.
// 사용: npm run sync:ds -- <slug> [<slug> …] [--source <원본 저장소 폴더>] [--rules <비공개 규칙.json>] [--summary <결과.md>] [--check]
//   원본의 <root>/*/site.json 이 있는 폴더가 디자인 시스템이다(폴더 이름이 _ 로 시작하면 제외). slug 를 생략하면 전부
//   site.json = { "slug": 사이트 주소 이름, "entry": entry.json 내용, "package": ds-package.json 내용(선택, 있으면 MCP 패키지) }
//   --source  우리기획_문서를 이미 받아 둔 폴더(저장소 루트). 없으면 git 으로 받는다 (비공개라 DOCS_TOKEN 또는 gh 로그인 필요)
//   --check   검사만 하고 사이트 파일은 바꾸지 않는다
//
// 순서: 원본 받기 → 공개용 손질(replace) → 공개 전 검사(forbid, 하나라도 걸리면 멈춤) → 사이트 폴더 갱신
//       → site.json 의 package 가 있으면 MCP 패키지 재생성. 사이트 쪽 파일은 모두 원본에서 만들어진다(_ds_source.json 기록만 예외)
//
// 이 저장소는 공개라서 고객 이름 같은 규칙은 비공개 규칙 파일에 둔다. 찾는 순서:
//   --rules <파일> → 환경변수 DS_PUBLISH_RULES(JSON 문자열) → 원본 저장소의 <root>/_publish-rules.json → 저장소 루트 .ds-publish-rules.json (gitignore)
// 비공개 규칙이 하나도 없으면 멈춘다. 검사 결과는 파일·줄·규칙 id 만 찍는다(Actions 기록이 공개되므로 걸린 내용은 찍지 않는다).

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const config = JSON.parse(readFileSync(join(root, 'scripts', 'ds-sync.config.json'), 'utf8'));
const catalogDir = join(root, 'public', 'catalog');

// ── 인자 ────────────────────────────────────────────────
const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const flag = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return false;
  args.splice(i, 1);
  return true;
};
const sourceArg = opt('--source');
const rulesArg = opt('--rules');
const summaryPath = opt('--summary');
const checkOnly = flag('--check');
const requestedSlugs = args;
const SITE_ONLY = ['_ds_source.json']; // 사이트에서 만드는 기록 (원본에 없음)
const RESERVED = ['catalog', 'compare', '404', '_astro', 'ds', 'mcp', 'ui-pattern'];

function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exit(1);
}
const toPosix = (p) => p.split(sep).join('/');
const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

// ── 원본 받기 ───────────────────────────────────────────
function fetchSource() {
  if (sourceArg) return { dir: sourceArg, temp: false };
  const dir = mkdtempSync(join(tmpdir(), 'ds-src-'));
  let token = process.env.DOCS_TOKEN;
  if (!token) {
    try {
      token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch {}
  }
  if (!token) fail('원본 저장소가 비공개라 토큰이 필요합니다. DOCS_TOKEN 환경변수를 넣거나 gh auth login 하세요.');
  const url = `https://github.com/${config.source.repo}.git`;
  // 커밋 기록은 전부 받아(파일 내용은 sparse 폴더만) 폴더별 마지막 커밋을 정확히 남긴다. 토큰은 주소에 넣지 않고 요청 머리글로만 보낸다. 자격 증명 도우미를 끄면 PC 에 저장되거나 계정 선택 창이 뜨지 않는다
  const auth = Buffer.from(`x-access-token:${token}`).toString('base64');
  const gitOpts = ['-c', 'core.autocrlf=false', '-c', 'credential.helper=', '-c', `http.https://github.com/.extraheader=AUTHORIZATION: basic ${auth}`];
  const env = { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never' };
  console.log("원본 받는 중");
  try {
    execFileSync('git', [...gitOpts, 'clone', '-q', '--filter=blob:none', '--sparse', '--branch', config.source.branch, url, dir], { stdio: ['ignore', 'ignore', 'pipe'], env });
    // sparse-checkout 이 빠진 파일을 다시 받을 때도 같은 머리글이 필요하다
    execFileSync('git', [...gitOpts, 'sparse-checkout', 'set', config.source.root], { cwd: dir, stdio: ['ignore', 'ignore', 'pipe'], env });
  } catch (e) {
    // 토큰이 오류 메시지에 섞이지 않게 지운다
    fail(`원본을 받지 못했습니다: ${String(e.stderr ?? e.message).replaceAll(token, '***').replaceAll(auth, '***').trim()}`);
  }
  return { dir, temp: true };
}

function sourceInfo(dir) {
  try {
    const commit = git(dir, 'rev-parse', 'HEAD');
    const committedAt = git(dir, 'log', '-1', '--format=%cI');
    const folderCommit = (path) => git(dir, 'log', '-1', '--format=%H', '--', path) || commit;
    return { commit, committedAt, folderCommit };
  } catch {
    return { commit: null, committedAt: null, folderCommit: () => null };
  }
}

// ── 규칙 ────────────────────────────────────────────────
function loadPrivateRules(srcDir) {
  const tries = [
    rulesArg && { from: rulesArg, text: () => readFileSync(rulesArg, 'utf8') },
    process.env.DS_PUBLISH_RULES && { from: '환경변수 DS_PUBLISH_RULES', text: () => process.env.DS_PUBLISH_RULES },
    { from: "원본 저장소의 _publish-rules.json", path: join(srcDir, config.source.root, '_publish-rules.json') },
    { from: '.ds-publish-rules.json', path: join(root, '.ds-publish-rules.json') },
  ].filter(Boolean);
  for (const t of tries) {
    if (t.path && !existsSync(t.path)) continue;
    const text = t.text ? t.text() : readFileSync(t.path, 'utf8');
    let rules;
    try {
      rules = JSON.parse(text);
    } catch {
      fail(`비공개 규칙을 읽지 못했습니다 (${t.from}): JSON 형식이 아닙니다`);
    }
    // 비어 있거나 키 이름이 틀린 규칙으로 검사가 0개로 도는 일을 막는다 (고객 이름 forbid 가 1개 이상이어야 함)
    const ok = (list, keys) => Array.isArray(list) && list.every((r) => r && keys.every((k) => typeof r[k] === 'string' && r[k]));
    if (!ok(rules.forbid, ['find']) || rules.forbid.length === 0) fail(`비공개 규칙 (${t.from}) 에 forbid 가 없습니다. 고객 이름 금지 규칙이 1개 이상 있어야 합니다.`);
    if (rules.replace !== undefined && !ok(rules.replace, ['find']) ) fail(`비공개 규칙 (${t.from}) 의 replace 형식이 잘못됐습니다 ({"find","replace"} 목록)`);
    if ((rules.replace ?? []).some((r) => typeof r.replace !== 'string')) fail(`비공개 규칙 (${t.from}) 의 replace 항목에 replace 값이 없습니다`);
    return { from: t.from, replace: rules.replace ?? [], forbid: rules.forbid };
  }
  fail('비공개 규칙(고객 이름 등)을 찾지 못했습니다. README 의 "디자인 시스템 원본 가져오기" 를 보세요.');
}

const compile = (list, kind) =>
  list.map((r, i) => {
    try {
      return { ...r, id: r.id ?? `${kind}-${i + 1}`, re: new RegExp(r.find, 'g') };
    } catch {
      fail(`규칙 정규식 오류: ${r.id ?? `${kind}-${i + 1}`}`);
    }
  });

// ── 파일 목록 ───────────────────────────────────────────
function walk(dir, base = dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const rel = toPosix(relative(base, full));
    if (statSync(full).isDirectory()) {
      if (name.startsWith('.')) continue; // .omc 같은 숨김 폴더는 대상 아님
      walk(full, base, out);
    } else out.push(rel);
  }
  return out;
}
const excluded = (rel) => rel.split('/').some((part) => config.exclude.includes(part));
// 목록에 있는 확장자이거나, 앞 8KB 에 NUL 바이트가 없으면 글 파일로 보고 손질·검사한다 (yaml·csv 등 목록 밖 글 파일도 놓치지 않게)
const isListed = (rel) => config.textExtensions.includes(extname(rel).toLowerCase());
const isText = (rel, buf) => isListed(rel) || (buf !== undefined && !buf.subarray(0, 8192).includes(0));
// UTF-16(메모장 '유니코드' 저장 등)은 UTF-8 로 읽으면 글자 사이에 NUL 이 끼어 검사를 빠져나가므로 찾아서 멈춘다
function isUtf16(buf) {
  if (buf.length >= 2 && ((buf[0] === 0xff && buf[1] === 0xfe) || (buf[0] === 0xfe && buf[1] === 0xff))) return true;
  const n = Math.min(buf.length, 512) & ~1;
  if (n < 16) return false;
  let zeroOdd = 0;
  let zeroEven = 0;
  for (let i = 0; i < n; i += 2) {
    if (buf[i] === 0) zeroEven++;
    if (buf[i + 1] === 0) zeroOdd++;
  }
  return zeroOdd / (n / 2) > 0.6 || zeroEven / (n / 2) > 0.6;
}
// BOM 없는 목록 밖 파일: UTF-16 으로 읽었을 때 거의 다 읽히는 글자면 글 파일로 본다 (글꼴·이미지는 여기서 걸러짐)
function looksLikeUtf16Text(buf) {
  const head = buf.subarray(0, Math.min(buf.length, 1024) & ~1);
  const le = head.toString('utf16le');
  const be = Buffer.from(head).swap16().toString('utf16le');
  const printable = (c) => { const n = c.charCodeAt(0); return n === 9 || n === 10 || n === 13 || (n >= 32 && n < 127) || (n >= 160 && n < 0xd800) || (n >= 0xe000 && n < 0xfffe); };
  const ok = (t) => [...t].filter(printable).length / Math.max(t.length, 1) > 0.95;
  return ok(le) || ok(be);
}
const appliesTo = (rule, rel) => !rule.files || rule.files.includes(extname(rel).toLowerCase());

// ── 디자인 시스템 찾기 (원본의 */site.json) ─────────────
function discover(srcDir, forbid) {
  const base = join(srcDir, config.source.root);
  if (!existsSync(base)) fail('원본 디자인 시스템 폴더가 없습니다 (scripts/ds-sync.config.json 의 source.root 확인)');
  const systems = [];
  const errors = [];
  // Actions 기록은 공개될 수 있어 오류에 원본 폴더 이름 대신 순번을 쓴다
  let n = 0;
  for (const folder of readdirSync(base).sort()) {
    if (folder.startsWith('_') || folder.startsWith('.')) continue;
    const sitePath = join(base, folder, 'site.json');
    if (!statSync(join(base, folder)).isDirectory() || !existsSync(sitePath)) continue;
    const where = process.env.GITHUB_ACTIONS ? `site.json 이 있는 폴더 중 ${++n}번째` : folder;
    let site;
    try {
      site = JSON.parse(readFileSync(sitePath, 'utf8'));
    } catch {
      errors.push(`${where}/site.json: JSON 형식이 아닙니다`);
      continue;
    }
    const slug = site.slug;
    if (typeof slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) errors.push(`${where}/site.json: slug 는 영문 소문자·숫자·하이픈만 (예: web-basic)`);
    else if (RESERVED.includes(slug)) errors.push(`${where}/site.json: slug 가 예약된 이름입니다 (${RESERVED.join(', ')} 은 쓸 수 없음)`);
    else if (systems.some((s) => s.slug === slug)) errors.push(`${where}/site.json: slug 가 다른 폴더와 겹칩니다`);
    // slug 는 로그·사이트 주소에 나오므로 찍기 전에 금지 내용을 검사한다 (걸린 slug 는 찍지 않음)
    else {
      const hit = forbid.find((r) => ((r.re.lastIndex = 0), r.re.test(slug)));
      if (hit) errors.push(`${where}/site.json: slug 에 공개 금지 내용 [${hit.id}]`);
    }
    if (!site.entry || typeof site.entry !== 'object') errors.push(`${where}/site.json: entry(이름·종류·유형·요약)가 없습니다`);
    if (site.package !== undefined && (typeof site.package !== 'object' || !site.package)) errors.push(`${where}/site.json: package 는 객체여야 합니다`);
    systems.push({ slug, folder, site });
  }
  if (errors.length) fail(`site.json 오류\n  ${errors.join('\n  ')}`);
  return systems;
}

// ── 한 디자인 시스템 ────────────────────────────────────
function prepare(sys, srcDir, rules) {
  const folder = join(srcDir, config.source.root, sys.folder);
  // 원본 파일 + site.json 에서 만드는 entry.json · ds-package.json (site.json 자체는 사이트에 올리지 않음)
  const sourceFiles = new Map();
  for (const rel of walk(folder)) {
    if (excluded(rel) || rel === 'site.json' || SITE_ONLY.includes(rel)) continue;
    if (rel === 'entry.json' || rel === 'ds-package.json') fail(`${sys.slug}: 원본에 ${rel} 대신 site.json 의 ${rel === 'entry.json' ? 'entry' : 'package'} 를 쓰세요`);
    sourceFiles.set(rel, readFileSync(join(folder, rel)));
  }
  const json = (o) => Buffer.from(JSON.stringify(o, null, 2) + '\n', 'utf8');
  sourceFiles.set('entry.json', json(sys.site.entry));
  if (sys.site.package) sourceFiles.set('ds-package.json', json(sys.site.package));
  const files = new Map(); // rel → Buffer (손질 뒤)
  const replaced = {};
  for (const [rel, raw] of sourceFiles) {
    let buf = raw;
    // 손질(replace·줄바꿈 정리)은 목록에 있는 확장자만. 목록 밖 글 파일은 바이트를 바꾸지 않고 검사만 한다
    if (isListed(rel) && !isUtf16(buf)) {
      let text = buf.toString('utf8').replace(/\r\n/g, '\n');
      for (const r of rules.replace) {
        if (!appliesTo(r, rel)) continue;
        const next = text.replace(r.re, r.replace);
        if (next !== text) replaced[r.id] = (replaced[r.id] ?? 0) + 1;
        text = next;
      }
      buf = Buffer.from(text, 'utf8');
    }
    files.set(rel, buf);
  }
  // 공개 전 검사 - 파일 이름(경로)과 텍스트 내용. 바이너리(글꼴·이미지) 내용은 보지 않는다
  // Actions 기록은 공개될 수 있으므로, 이름이 걸린 파일은 CI 에서 경로를 가린다
  const hits = [];
  const masked = new Set();
  // slug 는 사이트 주소(폴더 이름)가 되므로 함께 검사한다
  for (const r of rules.forbid) {
    r.re.lastIndex = 0;
    if (r.re.test(sys.slug)) hits.push({ rel: 'site.json', where: 'slug', id: r.id });
  }
  const show = (rel) => (process.env.GITHUB_ACTIONS && masked.has(rel) ? '(이름 가림)' : rel);
  for (const rel of files.keys()) {
    for (const r of rules.forbid) {
      r.re.lastIndex = 0;
      if (r.re.test(rel)) {
        masked.add(rel);
        hits.push({ rel, where: '파일 이름', id: r.id });
      }
    }
  }
  for (const [rel, buf] of files) {
    if (isUtf16(buf) && (isListed(rel) || buf[0] === 0xff || buf[0] === 0xfe || looksLikeUtf16Text(buf))) {
      hits.push({ rel, where: 'UTF-16 인코딩 (UTF-8 로 다시 저장해 주세요)', id: 'encoding' });
      continue;
    }
    if (!isText(rel, buf)) continue;
    const lines = buf.toString('utf8').split('\n');
    for (const r of rules.forbid) {
      if (!appliesTo(r, rel)) continue;
      lines.forEach((line, i) => {
        r.re.lastIndex = 0;
        if (r.re.test(line)) hits.push({ rel, where: `${i + 1}줄`, id: r.id });
      });
    }
  }
  // 견본 카드 목록(_ds_manifest.json cards)에 없는 preview/*.html - 사이트 미리보기·MCP 에 안 나오므로 알린다
  let unlisted = [];
  if (files.has('_ds_manifest.json')) {
    try {
      const listed = new Set((JSON.parse(files.get('_ds_manifest.json').toString('utf8')).cards ?? []).map((c) => c.path));
      unlisted = [...files.keys()].filter((rel) => /^preview\/[^_/][^/]*\.html$/.test(rel) && !listed.has(rel));
    } catch {
      hits.push({ rel: '_ds_manifest.json', where: 'JSON 형식 오류', id: 'manifest' });
    }
  }
  return { files, replaced, unlisted, hits: hits.map((h) => `${show(h.rel)} ${h.where}  [${h.id}]`) };
}

function apply(slug, files) {
  const dir = join(catalogDir, slug);
  mkdirSync(dir, { recursive: true });
  const before = existsSync(dir) ? walk(dir).filter((rel) => !SITE_ONLY.includes(rel)) : [];
  const added = [];
  const changed = [];
  for (const [rel, buf] of files) {
    const target = join(dir, rel);
    if (!existsSync(target)) added.push(rel);
    else if (!readFileSync(target).equals(buf)) changed.push(rel);
    else continue;
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, buf);
  }
  const removed = before.filter((rel) => !files.has(rel));
  for (const rel of removed) rmSync(join(dir, rel));
  return { added, changed, removed };
}

const readVersion = (slug) => {
  const p = join(root, 'public', 'ds', slug, 'manifest.json');
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')).version : null;
};

// ── 실행 ────────────────────────────────────────────────
const src = fetchSource();
const info = sourceInfo(src.dir);
const priv = loadPrivateRules(src.dir);
const rules = {
  replace: compile([...config.replace, ...priv.replace], 'replace'),
  forbid: compile([...config.forbid, ...priv.forbid], 'forbid'),
};
console.log(`규칙: 공개 ${config.replace.length + config.forbid.length}개 + 비공개 ${priv.replace.length + priv.forbid.length}개 (${priv.from})`);

const systems = discover(src.dir, rules.forbid);
for (const s of requestedSlugs) if (!systems.some((x) => x.slug === s)) fail(`원본에 없는 slug: ${s} (원본 폴더의 site.json slug 확인)`);
const targets = requestedSlugs.length ? systems.filter((x) => requestedSlugs.includes(x.slug)) : systems;
// 사이트에는 있는데 원본에서 사라진 디자인 시스템 (지우지 않고 알리기만 한다)
const orphans = requestedSlugs.length ? [] : readdirSync(catalogDir).filter((d) => existsSync(join(catalogDir, d, '_ds_source.json')) && !systems.some((x) => x.slug === d));
console.log(`원본의 디자인 시스템: ${systems.map((x) => x.slug).join(', ') || '(없음 - site.json 이 있는 폴더가 없습니다)'}`);
for (const o of orphans) console.log(`! ${o}: 원본에서 찾지 못했습니다 (폴더나 site.json 이 사라짐). 사이트에서는 지우지 않았습니다`);
const prepared = targets.map((sys) => ({ slug: sys.slug, folder: sys.folder, ...prepare(sys, src.dir, rules) }));
const blocked = prepared.filter((p) => p.hits.length);
if (blocked.length) {
  console.error('\n✗ 공개 전 검사에 걸렸습니다. 사이트 파일은 바꾸지 않았습니다.');
  for (const p of blocked) {
    console.error(`  ${p.slug}`);
    for (const h of p.hits) console.error(`    ${h}`);
  }
  console.error('\n원본(우리기획_문서)에서 해당 내용을 고치거나, 공개용으로 바꿀 규칙(replace)을 비공개 규칙에 더하세요.');
  if (src.temp) rmSync(src.dir, { recursive: true, force: true });
  process.exit(2);
}

const report = [];
for (const p of prepared) {
  const label = p.slug;
  if (checkOnly) {
    console.log(`✓ ${label}: 검사 통과 (파일 ${p.files.size}개, 손질 ${JSON.stringify(p.replaced)})`);
    continue;
  }
  const { added, changed, removed } = apply(p.slug, p.files);
  const touched = added.length + changed.length + removed.length > 0;
  const sourcePath = `${config.source.root}/${p.folder}`;
  const sourceFile = join(catalogDir, p.slug, '_ds_source.json');
  // 원본 폴더의 커밋이 바뀌었으면(내용이 그대로여도) 기록을 갱신한다 - 그래야 정기 확인이 같은 원본을 다시 가져오지 않는다
  const folderCommit = info.folderCommit(sourcePath);
  const prevCommit = existsSync(sourceFile) ? JSON.parse(readFileSync(sourceFile, 'utf8')).commit : null;
  const sourceMoved = folderCommit && folderCommit !== prevCommit;
  if (touched || sourceMoved || !existsSync(sourceFile)) {
    // 사이트로 공개되는 파일이라 원본 저장소 이름·폴더 경로는 적지 않고 커밋만 남긴다
    writeFileSync(sourceFile, JSON.stringify({ commit: folderCommit, syncedFromHead: info.commit, committedAt: info.committedAt }, null, 2) + '\n');
  }
  let version = null;
  // 공개 파일이 바뀐 경우만 MCP 패키지를 다시 만든다 (원본 커밋만 바뀐 경우 기준 캡처를 다시 찍어 생기는 잡음을 피함). manifest.source = 마지막으로 패키지를 만든 원본 커밋
  if (touched && existsSync(join(catalogDir, p.slug, 'ds-package.json'))) {
    const old = readVersion(p.slug);
    console.log(`MCP 패키지 다시 만드는 중: ${p.slug}`);
    execFileSync(process.execPath, [join(root, 'scripts', 'build-ds-package.mjs'), p.slug], { cwd: root, stdio: 'inherit' });
    version = { old, now: readVersion(p.slug) };
  }
  console.log(`${touched ? '✓' : '·'} ${label}: 추가 ${added.length} · 바뀜 ${changed.length} · 지움 ${removed.length}`);
  for (const rel of p.unlisted) console.log(`    ! ${rel}: 견본 카드 목록(_ds_manifest.json cards)에 없어 미리보기·MCP 에 나오지 않습니다`);
  for (const [mark, list] of [['+', added], ['~', changed], ['-', removed]]) for (const rel of list) console.log(`    ${mark} ${rel}`);
  report.push({ slug: p.slug, added, changed, removed, unlisted: p.unlisted, version, touched, sourceMoved: Boolean(sourceMoved), isNew: !prevCommit });
}
if (src.temp) rmSync(src.dir, { recursive: true, force: true });

if (summaryPath && !checkOnly) {
  const short = info.commit ? info.commit.slice(0, 7) : '알 수 없음';
  const lines = [
    `원본 커밋: ${short} (${info.committedAt ?? ''})`,
    '',
    ...orphans.map((o) => `- ⚠ \`${o}\`: 원본에서 사라졌습니다. 사이트에서 지우려면 따로 PR 로 정리하세요`),
    ...(orphans.length ? [''] : []),
    ...report.flatMap((r) => [
      `### ${r.slug}`,
      r.touched ? `- 추가 ${r.added.length} · 바뀜 ${r.changed.length} · 지움 ${r.removed.length}` : r.sourceMoved ? '- 원본 커밋만 바뀌고 공개 파일은 그대로 (`_ds_source.json` 기록만 갱신, MCP 패키지는 다시 만들지 않음)' : '- 바뀐 것 없음',
      ...r.added.map((f) => `  - 추가 \`${f}\``),
      ...r.changed.map((f) => `  - 바뀜 \`${f}\``),
      ...r.removed.map((f) => `  - 지움 \`${f}\``),
      ...(r.isNew ? ['- **새 디자인 시스템** - 이름·유형·소개를 확인하세요'] : []),
      ...(r.unlisted.length ? [`- 견본 카드 목록에 없는 견본(미리보기·MCP 에 안 나옴): ${r.unlisted.map((c) => `\`${c}\``).join(', ')}`] : []),
      ...(r.version ? [`- MCP 패키지 버전 ${r.version.old ?? '없음'} → ${r.version.now}`] : []),
      '',
    ]),
  ];
  appendFileSync(summaryPath, lines.join('\n'));
}
const anyTouched = report.some((r) => r.touched || r.sourceMoved);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${anyTouched}\ncommit=${info.commit ?? ''}\n`);
