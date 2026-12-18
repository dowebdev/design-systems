## 작업 리포트 — 사용법 페이지 너비 통일

**원인**: `src/pages/ai.astro` 의 본문 영역만 `max-width: 880px`·위 여백 40px 로 따로 정해져 있었습니다. 다른 페이지(홈·디자인 시스템 목록·비교)는 사이트 공통 너비 `--site-width`(1280px)·위 여백 56px 를 씁니다.

**수정**: 본문 영역을 공통 너비·여백으로 맞추고, 제목·설명은 목록 페이지들이 쓰는 공용 `PageHero` 로 바꿨습니다.

빨간 박스 = 본문 영역, 파란 박스 = 헤더 로고

| | 사용법 (전) | 사용법 (후) | 디자인 시스템 목록 (기준) |
|---|---|---|---|
| 1280 | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/27/evidence/before-guide-1280.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/27/evidence/after-guide-1280.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/27/evidence/after-list-1280.webp) |
| 375 | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/27/evidence/before-guide-375.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/27/evidence/after-guide-375.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/27/evidence/after-list-375.webp) |

### 측정 (제목 시작 위치·크기)
| 화면 | 전 | 후 | 목록 페이지 |
|---|---|---|---|
| 1280 | x=224, y=132, 32px | x=24, y=113, 36px | x=24, y=113, 36px |
| 375 | x=16, y=120, 32px | x=16, y=89, 28px | x=16, y=89, 28px |

`npm run build` 통과
