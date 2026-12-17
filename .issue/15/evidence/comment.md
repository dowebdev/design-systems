## 작업 리포트 — AI(MCP) 사용 안내 공통화

직원은 **"우리기획 디자인 시스템으로 이 화면 만들어 줘"** 만 말하고, 스타일은 AI 가 보여 주는 목록에서 고르게 바꿨습니다. (브랜치 `feat/15-ai-guide`, 로컬 미리보기 1280px)

### 홈 — AI 안내 띠 추가 (빨간 박스)
| 전 | 후 |
|---|---|
| ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/15/evidence/before-home.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/15/evidence/after-home.webp) |

### 디자인 시스템 상세 — 큰 상자·버튼 → 요약 아래 'AI 사용 가능' 표시
| 전 | 후 |
|---|---|
| ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/15/evidence/before-basic.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/15/evidence/after-basic.webp) |
| ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/15/evidence/before-company.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/15/evidence/after-company.webp) |

- 전: 안내가 Basic 상세 안 회색 상자에만 있고, 부르는 말에 "(관리자 디자인 Basic)" 이 박혀 있었음. 제목 옆 Markdown 복사·원문이 주된 버튼처럼 보였음
- 후: 개요에서 두 버튼 제거(문서 페이지에선 작은 글자 링크 "글 복사·원문"), Company 는 "AI 준비 중"

### 새 페이지 `/ai/` "AI로 쓰기" (상단 메뉴)
![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/15/evidence/after-ai.webp)

### MCP
- `public/mcp/index.php`: 사용자가 스타일 이름을 말했어도 **항상 목록을 보여 주고 "이 스타일로 할까요?" 확인** (INSTRUCTIONS · list_design_systems 설명 · apply_design)
- 실제 AI 시험(Claude Code·Codex, 두 가지 말)은 운영 반영 뒤 진행 — MCP 는 운영 서버에서만 돕니다

### 확인
- `npm run build` 통과, 사이트 전체에 스타일 이름이 박힌 부르는 말 0건
- README 부르는 말·안내 위치 갱신
