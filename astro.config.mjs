// @ts-check
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// UI 패턴(/ui-pattern/) 영역은 원본 UI Pattern Atlas 코드를 그대로 쓰고, 원본은 `@/` 로 자기 src 를 가리킨다.
const atlasSrc = fileURLToPath(new URL('./src/vendor/ui-pattern-atlas/src', import.meta.url));

// https://astro.build/config
export default defineConfig({
  // 배포 주소. 페이지의 canonical·og:url 에 쓰인다.
  site: 'https://design.doweb.kr',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '@': atlasSrc } },
  },
  markdown: {
    // 라이트·다크 색을 둘 다 CSS 변수로 내보내고 Layout 의 light-dark() 로 고른다.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
});
