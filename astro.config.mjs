// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  markdown: {
    // 라이트·다크 색을 둘 다 CSS 변수로 내보내고 Layout 의 light-dark() 로 고른다.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
  },
});
