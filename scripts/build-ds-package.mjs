// 디자인 시스템 MCP 패키지 만들기. 사용: npm run ds:package -- <slug> [<slug> …]   (생략하면 ds-package.json 이 있는 전부)
//
// public/catalog/<slug>/ds-package.json 과 견본 카드(_ds_manifest.json 의 cards)를 읽어 public/ds/<slug>/ 를 만든다.
//   manifest.json        규칙 · 질문 · 넣을 파일(주소·sha256) · 요소 목록
//   components/<id>.html 견본 카드를 브라우저로 그린 실제 HTML (React 가 만드는 마크업과 같다)
//   reference/<id>-<theme>.png  기준 캡처 (무손실, 같은 뷰포트로 찍어 픽셀 비교에 쓴다)
// 그리고 public/ds/index.json 에 목록을 쓴다. MCP(public/mcp/index.php)는 이 파일들만 읽는다.
// 견본 카드가 아이콘·React 를 CDN(unpkg)에서 불러오므로 인터넷이 필요하다. 생성물은 커밋한다.

import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const catalogDir = join(root, 'public', 'catalog');
const outRoot = join(root, 'public', 'ds');
const SITE_URL = 'https://design.doweb.kr';

async function loadPlaywright() {
  const pick = (m) => (m?.chromium ? m : m?.default?.chromium ? m.default : null);
  try {
    return pick(await import('playwright'));
  } catch {}
  // 전역 설치(npm i -g playwright)도 찾는다
  try {
    const { execSync } = await import('node:child_process');
    const globalRoot = execSync('npm root -g', { encoding: 'utf8' }).trim();
    const req = createRequire(join(globalRoot, 'noop.js'));
    return pick(await import(pathToFileURL(req.resolve('playwright')).href));
  } catch {}
  throw new Error('playwright 를 찾지 못했습니다. npm i -D playwright && npx playwright install chromium');
}

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
// 견본 카드 경로 → 요소 id. preview/ 밖 견본(예: ui_kits/adminlte/index.html → adminlte)도 / 없는 id 로 만든다
const slugIdOf = (path) =>
  path
    .replace(/^(preview|ui_kits)\//, '')
    .replace(/\.html$/, '')
    .replace(/\/index$/, '')
    .replace(/^components-/, '')
    .replaceAll('/', '-');

// public/ 를 정적 서버로 띄운다 (견본 카드가 상대 경로로 CSS·JS 를 불러오므로 file:// 대신)
function serve(dir) {
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.otf': 'font/otf', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = join(dir, path);
    if (!file.startsWith(dir) || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(0, () => resolve({ server, port: server.address().port })));
}

async function buildOne(slug, browser, port) {
  const dir = join(catalogDir, slug);
  const pkg = JSON.parse(readFileSync(join(dir, 'ds-package.json'), 'utf8'));
  const entry = JSON.parse(readFileSync(join(dir, 'entry.json'), 'utf8'));
  const dsManifest = JSON.parse(readFileSync(join(dir, '_ds_manifest.json'), 'utf8'));
  const out = join(outRoot, slug);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'components'), { recursive: true });
  mkdirSync(join(out, 'reference'), { recursive: true });

  // 넣을 파일: 주소 + sha256 (원본 그대로 받았는지 확인용)
  const fileInfo = (rel) => {
    const buf = readFileSync(join(dir, rel));
    return { path: rel, url: `${SITE_URL}/catalog/${slug}/${rel}`, sha256: sha256(buf), bytes: buf.length };
  };
  const install = Object.fromEntries(
    Object.entries(pkg.install).map(([id, spec]) => [id, { ...spec, files: spec.files.map(fileInfo) }]),
  );

  // 견본 카드 → HTML 예시 + 기준 캡처(테마별)
  const components = [];
  for (const card of dsManifest.cards) {
    const id = slugIdOf(card.path);
    const [width, height] = (card.viewport ?? '960x720').split('x').map(Number);
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.goto(`http://localhost:${port}/catalog/${slug}/${card.path}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    // 기준 캡처가 매번 같도록 애니메이션(불러오는 중 회전 등)을 첫 프레임에 멈춘다
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' });
    await page.waitForTimeout(400);
    const html = await page.evaluate(() => document.querySelector('#root')?.innerHTML ?? '');
    writeFileSync(
      join(out, 'components', `${id}.html`),
      `<!-- ${entry.name} · ${card.name}: 견본 카드(${card.path})를 그린 실제 HTML. 이 마크업·클래스를 그대로 쓴다.\n     바깥을 <div class="${pkg.rootClass}"> 로 감싸고 진입 CSS·아이콘 CSS 를 연결해야 같은 모양이 된다 -->\n${html}\n`,
    );
    const references = {};
    for (const theme of pkg.themes) {
      await page.evaluate((attr) => {
        const el = document.documentElement;
        el.removeAttribute('data-theme');
        if (attr) el.setAttribute(attr.name, attr.value);
      }, theme.attr);
      await page.waitForTimeout(200);
      const file = `${id}-${theme.id}.png`;
      await page.screenshot({ path: join(out, 'reference', file) });
      references[theme.id] = `${SITE_URL}/ds/${slug}/reference/${file}`;
    }
    await page.close();
    components.push({
      id,
      name: card.name,
      group: card.group,
      subtitle: card.subtitle ?? '',
      viewport: { width, height },
      html: `${SITE_URL}/ds/${slug}/components/${id}.html`,
      reference: references,
      preview: `${SITE_URL}/catalog/${slug}/${card.path}`,
    });
    process.stdout.write(`  · ${id}\n`);
  }

  // 버전: 넣을 파일 + 예시 HTML + 규칙·질문·강조색 안내의 해시 (AI 에게 주는 내용이 바뀌면 바뀐다)
  const versionSource = [
    `guide:${sha256(JSON.stringify({ rules: pkg.rules, questions: pkg.questions, accent: pkg.accent, icons: pkg.icons, install: pkg.install }))}`,
    ...Object.values(install).flatMap((spec) => spec.files.map((f) => `${f.path}:${f.sha256}`)),
    ...components.map((c) => `${c.id}:${sha256(readFileSync(join(out, 'components', `${c.id}.html`)))}`),
  ].sort().join('\n');
  const version = sha256(versionSource).slice(0, 12);

  const manifest = {
    slug,
    name: entry.name,
    kind: entry.kind,
    category: entry.category,
    summary: entry.summary,
    version,
    generatedAt: new Date().toISOString(),
    // 원본(우리기획_문서) 어느 커밋에서 가져왔는지 - npm run sync:ds 가 남긴 _ds_source.json
    source: existsSync(join(dir, '_ds_source.json')) ? JSON.parse(readFileSync(join(dir, '_ds_source.json'), 'utf8')) : null,
    site: `${SITE_URL}/${entry.kind}/${slug}/`,
    rootClass: pkg.rootClass,
    themes: pkg.themes,
    icons: pkg.icons,
    accent: pkg.accent,
    rules: pkg.rules,
    questions: pkg.questions,
    install,
    componentsTable: `${SITE_URL}/catalog/${slug}/components/README.md`,
    // 토큰 CSS 위치는 디자인 시스템마다 다르다 (package.tokensCss, 없으면 components/tokens.css)
    tokensCss: `${SITE_URL}/catalog/${slug}/${pkg.tokensCss ?? 'components/tokens.css'}`,
    tokens: dsManifest.tokens ?? [],
    components,
  };
  writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  return { slug, name: entry.name, category: entry.category, summary: entry.summary, version, site: manifest.site, components: components.length };
}

const requested = process.argv.slice(2);
const slugs = requested.length
  ? requested
  : readdirSync(catalogDir).filter((s) => existsSync(join(catalogDir, s, 'ds-package.json')));
if (!slugs.length) throw new Error('ds-package.json 이 있는 디자인 시스템이 없습니다.');

const playwright = await loadPlaywright();
const { server, port } = await serve(join(root, 'public'));
const browser = await playwright.chromium.launch();
try {
  mkdirSync(outRoot, { recursive: true });
  const indexPath = join(outRoot, 'index.json');
  const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : { systems: [] };
  for (const slug of slugs) {
    console.log(`패키지 만드는 중: ${slug}`);
    const summary = await buildOne(slug, browser, port);
    index.systems = [...index.systems.filter((s) => s.slug !== slug), summary].sort((a, b) => a.slug.localeCompare(b.slug));
    console.log(`  → public/ds/${slug}/ (version ${summary.version}, 요소 ${summary.components}개)`);
  }
  index.generatedAt = new Date().toISOString();
  writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n');
} finally {
  await browser.close();
  server.close();
}
console.log(`목록: ${relative(root, join(outRoot, 'index.json')).split(sep).join('/')}`);
