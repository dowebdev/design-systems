import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { KINDS } from './catalog.config';

const kinds = Object.keys(KINDS) as [keyof typeof KINDS, ...(keyof typeof KINDS)[]];
// 종류 키는 주소의 첫 마디가 된다. 이미 쓰는 주소와 겹치면 안 된다.
const reserved = kinds.filter((kind) => ['catalog', 'compare', '404', '_astro'].includes(kind));
if (reserved.length) throw new Error(`[catalog.config] KINDS 에 쓸 수 없는 키: ${reserved.join(', ')}`);

const base = './public/catalog';
const folder = ({ entry }: { entry: string }) => entry.split('/')[0];

// 규칙에 어긋나면 빌드가 파일 이름과 함께 실패한다.
export const collections = {
  // 항목 메타. 폴더 이름이 slug 가 된다.
  entries: defineCollection({
    loader: glob({ pattern: '*/entry.json', base, generateId: folder }),
    // strict: 키 이름을 잘못 적으면(doc, tag 등) 조용히 버리지 않고 실패시킨다
    schema: z.strictObject({
      name: z.string().min(1),
      kind: z.enum(kinds),
      category: z.string().min(1),
      summary: z.string().min(1),
      facts: z.record(z.string(), z.string()).default({}),
      tags: z.array(z.string()).default([]),
      cover: z.string().optional(),
      docs: z
        .array(
          z.object({
            file: z.string().regex(/\.md$/i, '.md 파일이어야 합니다').refine((f) => f !== 'README.md', 'README.md 는 이미 개요 페이지입니다'),
            label: z.string().min(1),
            group: z.string().min(1).default('문서'),
          }),
        )
        .default([]),
    }),
  }),
  // 디자인 도구가 내보낸 미리보기·토큰 목록 (선택)
  manifests: defineCollection({
    loader: glob({ pattern: '*/_ds_manifest.json', base, generateId: folder }),
    schema: z.object({
      cards: z
        .array(
          z.object({
            path: z.string().min(1),
            group: z.string().min(1),
            name: z.string().min(1),
            subtitle: z.string().optional(),
            viewport: z.string().regex(/^\d+x\d+$/, '"720x220" 꼴이어야 합니다').default('1440x900'),
          }),
        )
        .default([]),
      tokens: z.array(z.object({ name: z.string(), value: z.string(), kind: z.string() })).default([]),
      themes: z
        .array(
          z.object({
            label: z.string().min(1),
            selector: z.string().regex(/^\[[\w-]+="[^"]+"\]$/, '\'[data-theme="dark"]\' 꼴이어야 합니다'),
          }),
        )
        .default([]),
    }),
  }),
  // 항목 폴더 안의 Markdown. id 는 "<slug>/<파일 경로>".
  docs: defineCollection({
    loader: glob({ pattern: '*/**/*.md', base, generateId: ({ entry }) => entry }),
  }),
};
