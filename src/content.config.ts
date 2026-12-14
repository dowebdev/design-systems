import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// 번들 안의 Markdown 을 그대로 읽는다. id 는 "<slug>/README.md" 형태.
export const collections = {
  docs: defineCollection({
    loader: glob({
      pattern: '*/{README,SKILL,CHECKLIST}.md',
      base: './public/systems',
      generateId: ({ entry }) => entry,
    }),
  }),
};
