import fs from 'node:fs';
import path from 'node:path';
import meta from '../systems.json';

export type Card = { path: string; group: string; name: string; subtitle?: string; viewport: string };
export type Token = { name: string; value: string; kind: string };

const GROUP_LABELS: Record<string, string> = {
  Colors: '색',
  Type: '타이포그래피',
  Spacing: '간격·효과',
  Components: '컴포넌트',
  Brand: '브랜드',
};
const GROUP_ORDER = Object.keys(GROUP_LABELS);
const DOC_LABELS: Record<string, string> = { SKILL: 'AI 지침', CHECKLIST: '체크리스트' };

const dir = (slug: string, file = '') => path.join(process.cwd(), 'public/systems', slug, file);

export const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const url = (to: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + to;

export const source = (slug: string, file: string) => fs.readFileSync(dir(slug, file), 'utf8');

export const systems = meta.map((m) => {
  const manifest = JSON.parse(source(m.slug, '_ds_manifest.json')) as { cards: Card[]; tokens: Token[] };
  for (const card of manifest.cards) {
    if (!fs.existsSync(dir(m.slug, card.path))) throw new Error(`${m.slug}: 미리보기 파일이 없음 ${card.path}`);
  }
  const rank = (g: string) => (GROUP_ORDER.includes(g) ? GROUP_ORDER.indexOf(g) : GROUP_ORDER.length);
  const groups = [...new Set(manifest.cards.map((c) => c.group))]
    .sort((a, b) => rank(a) - rank(b))
    .map((name) => ({
      name,
      slug: slugify(name),
      label: GROUP_LABELS[name] ?? name,
      cards: manifest.cards.filter((c) => c.group === name),
    }));
  const docs = Object.keys(DOC_LABELS)
    .filter((file) => fs.existsSync(dir(m.slug, `${file}.md`)))
    .map((file) => ({ file, slug: file.toLowerCase(), label: DOC_LABELS[file] }));
  return { ...m, groups, docs, tokens: manifest.tokens };
});

export type System = (typeof systems)[number];
