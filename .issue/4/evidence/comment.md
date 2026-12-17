## 작업 요약

직원이 Claude Code·Codex 에서 우리기획 디자인 시스템을 **원본 그대로** 불러 쓰는 MCP 를 만들고, 새 AI 세션으로 실제 검증했습니다.

- **MCP**: `https://design.doweb.kr/mcp/` (지금 서버 PHP 5.6, 로그인 없음, 읽기 전용) — 도구 5개 + 절차 프롬프트 `apply_design`
- **패키지**: 관리자 디자인 Basic — 견본 카드 13개를 브라우저로 그린 실제 HTML, 라이트·다크 기준 캡처, 넣을 파일과 sha256 (`npm run ds:package`)
- **사이트**: 상세 개요에 "AI로 이 디자인 쓰기" (등록 명령·부르는 말 복사)

## 종단 검증 (MCP 만 연결한 새 Claude Code 세션)

| 시험 | 결과 |
| --- | --- |
| 막연한 요청 "우리기획 디자인으로 대시보드 만들어 줘" | MCP 목록을 받아 **Basic 을 보여 주고 고르게 함** + 다크 모드·강조색·내용을 질문하고 대기 |
| 새 화면 — 순수 HTML | 기준 캡처와 **픽셀 차이 0** |
| 새 화면 — PHP (include 구조) | **픽셀 차이 0** |
| 새 화면 — React 19 + Vite | **픽셀 차이 0** |
| 기존 화면 입히기 (자체 CSS 가 있는 회원 목록) | 버튼·표·사이드 메뉴·검색창·카드 등 **8개 요소의 실제 스타일 값이 원본과 일치** |
| 비교: "Markdown 복사" 글만 줌 (MCP 없음) | **화면이 비어 있음** — 지침의 견본용 파일을 찾지 못해 그려지지 않음 |

세 세션 모두 도구 5개를 차례로 쓰고 파일 13개(React 는 12개)의 sha256 을 확인했습니다. 1회 비용 약 $0.45~0.77.

<details><summary>비교 이미지 (왼쪽 기준 · 가운데 결과 · 오른쪽 차이, 빨강이 다른 곳)</summary>

| 시험 | 비교 |
| --- | --- |
| HTML | ![HTML](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/e2e-html.webp) |
| PHP | ![PHP](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/e2e-php.webp) |
| React | ![React](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/e2e-react.webp) |
| Markdown 복사만 | ![baseline](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/e2e-baseline.webp) |
| 기존 화면 입히기 (전 · 후) | ![apply](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/e2e-apply.webp) |

</details>

## 사이트 변경 전후

| 전 | 후 |
| --- | --- |
| ![전](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/before/admin-basic-1280.webp) | ![후](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/admin-basic-1280-full.webp) |

빨간 박스: "AI로 이 디자인 쓰기" 상자(후). 모바일: [전](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/before/admin-basic-375.webp) · [후](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/admin-basic-375-full.webp)

## 함께 고친 것

- 윈도우 git 줄 끝 변환 때문에 PC 마다 CSS 체크섬이 달라질 수 있어 `.gitattributes` 로 `public/catalog`·`public/ds` 를 바이트 그대로 고정
- 브라우저 기본 입력 요소(라디오)는 찍을 때마다 20픽셀 안팎 달라져, 비교 안내에 0.1% 허용을 적음

## 남은 것

- 운영 서버에는 시험용으로 `/mcp/`·`/ds/` 와 Basic 파일(줄 끝 LF)만 올라가 있음. 사이트 안내 상자는 merge·배포 뒤 보임
- 관리자 디자인 Company 는 같은 틀로 다음 이슈
