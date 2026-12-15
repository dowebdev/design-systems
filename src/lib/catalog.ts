import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import { GALLERY_GROUPS, KINDS, NAV_ORDER } from '../catalog.config';

const ROOT = path.join(process.cwd(), 'public/catalog');

export type Card = { path: string; group: string; name: string; subtitle?: string; id: string; width: number; height: number };
export type Token = { name: string; value: string; kind: string };
export type Page = {
  slug: string;
  label: string;
  nav: string;
  type: 'doc' | 'gallery' | 'tokens';
  file?: string;
  cards?: Card[];
};
export type PreviewTheme = { label: string; attr: string; value: string };

export const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-|-$/g, '');

export const url = (to: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + to;

export const source = (slug: string, file: string) => fs.readFileSync(path.join(ROOT, slug, file), 'utf8');

const size = (viewport: string) => {
  const [width, height] = viewport.split('x').map(Number);
  return { width, height };
};
const duplicate = <T>(items: T[]) => items.find((item, i) => items.indexOf(item) !== i);

async function load() {
  const entries = await getCollection('entries');
  const manifests = new Map((await getCollection('manifests')).map((m) => [m.id, m.data]));

  // entry.json 이 빠졌거나 이름이 틀린 폴더가 조용히 사라지지 않게 한다
  const ids = new Set(entries.map((e) => e.id));
  for (const dir of fs.readdirSync(ROOT, { withFileTypes: true })) {
    if (dir.isDirectory() && !ids.has(dir.name)) {
      throw new Error(`[catalog/${dir.name}] entry.json 이 없습니다 (파일 이름은 소문자 entry.json)`);
    }
  }

  return entries
    .map(({ id: slug, data }) => {
      const fail = (message: string): never => {
        throw new Error(`[catalog/${slug}] ${message}`);
      };
      const has = (file: string) => fs.existsSync(path.join(ROOT, slug, file));
      const need = (file: string, why: string) => has(file) || fail(`${why}: ${file} 파일이 없습니다`);

      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail('폴더 이름은 영문 소문자, 숫자, 하이픈만 쓸 수 있습니다');
      need('README.md', '개요 문서');
      const manifest = manifests.get(slug) ?? { cards: [], tokens: [], themes: [] };

      const cards: Card[] = manifest.cards.map((card) => {
        need(card.path, `미리보기 "${card.name}"`);
        const id = `card-${slugify(card.path.replace(/^preview\//, '').replace(/\.html$/, ''))}`;
        return { ...card, ...size(card.viewport), id };
      });
      const sameCard = duplicate(cards.map((c) => c.id));
      if (sameCard) fail(`미리보기 경로가 겹칩니다: ${cards.filter((c) => c.id === sameCard).map((c) => c.path).join(', ')}`);

      // 알려진 group 은 GALLERY_GROUPS 에 적힌 순서, 나머지는 manifest 에 나온 순서
      const known = Object.keys(GALLERY_GROUPS);
      const groups = [...new Set(cards.map((c) => c.group))].sort(
        (a, b) => (known.indexOf(a) + 1 || 99) - (known.indexOf(b) + 1 || 99),
      );
      const pages: Page[] = [
        { slug: '', label: '개요', nav: '시작하기', type: 'doc', file: 'README.md' },
        ...groups.map(
          (group): Page => ({
            slug: slugify(group),
            label: GALLERY_GROUPS[group]?.label ?? group,
            nav: GALLERY_GROUPS[group]?.nav ?? '화면 예제',
            type: 'gallery',
            cards: cards.filter((c) => c.group === group),
          }),
        ),
        ...(manifest.tokens.length ? [{ slug: 'tokens', label: '토큰', nav: '레퍼런스', type: 'tokens' } as Page] : []),
        ...data.docs.map((doc): Page => {
          need(doc.file, `문서 "${doc.label}"`);
          return {
            slug: slugify(doc.file.replace(/^docs\//, '').replace(/\.md$/i, '')),
            label: doc.label,
            nav: doc.group,
            type: 'doc',
            file: doc.file,
          };
        }),
      ];
      const navs = [...new Set([...NAV_ORDER, ...pages.map((p) => p.nav)])];
      pages.sort((a, b) => navs.indexOf(a.nav) - navs.indexOf(b.nav));
      const samePage = duplicate(pages.map((p) => p.slug));
      if (samePage !== undefined) {
        const clash = pages.filter((p) => p.slug === samePage).map((p) => `"${p.label}"${p.file ? ` (${p.file})` : ''}`);
        fail(`페이지 주소 "/${samePage}" 가 겹칩니다: ${clash.join(' 와 ')}. 파일 이름이나 group 이름을 바꾸세요`);
      }

      if (data.cover) need(data.cover, '표지');
      const cover = data.cover
        ? {
            path: data.cover,
            html: data.cover.endsWith('.html'),
            ...size(manifest.cards.find((c) => c.path === data.cover)?.viewport ?? '1440x900'),
          }
        : undefined;
      // 표지가 없을 때 쓰는 색 띠: 토큰 중 #hex 색만 앞에서 8개
      const swatches = [
        ...new Set(manifest.tokens.filter((t) => t.kind === 'color' && /^#[0-9a-f]{3,8}$/i.test(t.value)).map((t) => t.value)),
      ].slice(0, 8);
      // '[data-theme="dark"]' → 미리보기 문서의 <html> 에 붙일 속성과 값
      const themes: PreviewTheme[] = manifest.themes.map((theme) => {
        const [, attr, value] = /^\[([\w-]+)="([^"]+)"\]$/.exec(theme.selector)!;
        return { label: theme.label, attr, value };
      });

      if (new Set(themes.map((t) => t.attr)).size > 1) fail('themes 의 selector 는 모두 같은 속성을 써야 합니다 (예: data-theme)');

      return {
        ...data,
        slug,
        kindLabel: KINDS[data.kind],
        href: `/${data.kind}/${slug}/`,
        navs: navs.filter((nav) => pages.some((p) => p.nav === nav)),
        pages,
        tokens: manifest.tokens as Token[],
        cover,
        swatches,
        themes,
      };
    })
    .sort((a, b) => a.category.localeCompare(b.category, 'ko') || a.name.localeCompare(b.name, 'ko'));
}

let cache: ReturnType<typeof load> | undefined;
export const getCatalog = () => (cache ??= load());
export type Entry = Awaited<ReturnType<typeof load>>[number];
