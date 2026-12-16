// UI Pattern Atlas(MIT) 원본을 src/vendor/ui-pattern-atlas 로 가져온다.
// 사용: npm run sync:atlas [-- --ref <브랜치|태그|커밋>] [-- --from <이미 받아 둔 원본 폴더>]
// 원본 파일은 고치지 않는다. 우리 쪽 연결 코드는 src/ui-pattern/ 에 둔다.

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'https://github.com/ydj515/ui-pattern-atlas.git';
const root = fileURLToPath(new URL('..', import.meta.url));
const dest = join(root, 'src', 'vendor', 'ui-pattern-atlas');

const args = process.argv.slice(2);
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
};
const ref = option('ref') ?? 'main';
let source = option('from');
let tempDir;

if (!source) {
  tempDir = mkdtempSync(join(tmpdir(), 'ui-pattern-atlas-'));
  source = join(tempDir, 'repo');
  console.log(`원본 받는 중: ${REPO} (${ref})`);
  execFileSync('git', ['clone', '--depth', '1', '--branch', ref, REPO, source], { stdio: 'inherit' });
}

const commit = execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const committedAt = execFileSync('git', ['-C', source, 'log', '-1', '--format=%cI'], { encoding: 'utf8' }).trim();

// 사이트 동작에 필요 없는 것: 테스트, 스토리북, 서버(MCP), 원본 진입점
const SKIP = [
  /\.test\.tsx?$/,
  /\.stories\.tsx?$/,
  /(^|\/)__snapshots__\//,
  /\/src\/server(\/|$)/,
  /\/src\/main\.tsx$/,
  /\/src\/test(\/|$)/,
];

const srcFrom = join(source, 'src');
rmSync(join(dest, 'src'), { recursive: true, force: true });
let copied = 0;
cpSync(srcFrom, join(dest, 'src'), {
  recursive: true,
  filter: (path) => {
    // 경로 표기(드라이브 문자·짧은 이름)가 source 와 달라도 맞도록 전체 경로의 뒷부분으로 판단한다
    const full = path.split(sep).join('/');
    if (SKIP.some((re) => re.test(full))) return false;
    if (/\.[a-z]+$/i.test(full)) copied += 1;
    return true;
  },
});
cpSync(join(source, 'LICENSE'), join(dest, 'LICENSE'));

// 원본 화면이 사이트 루트 주소(/guide-images/...)로 부르는 정적 파일. 우리 public 에 같은 주소로 둔다.
const PUBLIC_ASSETS = ['guide-images'];
for (const dir of PUBLIC_ASSETS) {
  const target = join(root, 'public', dir);
  rmSync(target, { recursive: true, force: true });
  if (existsSync(join(source, 'public', dir))) cpSync(join(source, 'public', dir), target, { recursive: true });
}

const pkg = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8'));
writeFileSync(
  join(dest, 'UPSTREAM.md'),
  `# UI Pattern Atlas 원본

이 폴더는 [ydj515/ui-pattern-atlas](https://github.com/ydj515/ui-pattern-atlas) 의 \`src/\` 를 그대로 옮긴 것입니다.
라이선스는 원본과 같은 MIT 이며 [LICENSE](./LICENSE) 에 원문이 있습니다.

| 항목 | 값 |
|---|---|
| 원본 커밋 | \`${commit}\` |
| 원본 커밋 시각 | ${committedAt} |
| 원본 버전 | ${pkg.version} |
| 가져온 참조 | \`${ref}\` |

- 여기 있는 파일은 직접 고치지 않습니다. 다시 가져오면 덮어써집니다.
- 다시 가져오기: \`npm run sync:atlas\` (특정 버전은 \`npm run sync:atlas -- --ref <태그|브랜치>\`)
- 테스트·스토리북·서버(MCP)·원본 진입점은 가져오지 않습니다.
- 사이트에 붙이는 코드는 \`src/ui-pattern/\` 에 있습니다.
- 원본 화면이 루트 주소로 부르는 정적 파일(\`public/${PUBLIC_ASSETS.join('`, `public/')}\`)도 함께 가져옵니다.
`,
);

if (tempDir) rmSync(tempDir, { recursive: true, force: true });
console.log(`가져옴: 파일 ${copied}개, 커밋 ${commit.slice(0, 7)} → ${relative(root, dest)}`);
if (!existsSync(join(dest, 'src', 'entities', 'pattern', 'catalog', 'index.ts'))) {
  throw new Error('패턴 목록(catalog/index.ts)이 없습니다. 원본 구조가 바뀌었는지 확인하세요.');
}
