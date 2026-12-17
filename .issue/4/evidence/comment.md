## 실사용 검증 — Claude Code · Codex

실제 업무처럼 견본과 다른 화면을 만들고, 기존 화면(부트스트랩)에 입혀 봤습니다. 견본과 화면이 다르므로 픽셀 비교 대신 아래로 확인했습니다.
- **지어낸 스타일 검사**: 결과 파일에서 디자인 시스템에 없는 색 코드·px·새 CSS 규칙 찾기 (견본에 있는 값·강조색 덮기는 허용)
- **같은 클래스 = 같은 모양**: 결과의 디자인 시스템 요소 전부를 견본의 같은 클래스 요소와 배경·테두리·둥글기·안쪽 여백·그림자로 비교 (강조색·다크는 같은 조건으로)
- **동작**: 모달·서랍 열고 닫기, 검색, 다크 전환·새로고침 유지

| 시험 | 도구 | 지어낸 스타일 | 같은 모양 | 동작 |
| --- | --- | --- | --- | --- |
| 막연한 요청 → 디자인 시스템 고르기·질문 | Codex | — | — | 목록을 보여 주고 디자인 시스템·화면·테마·강조색을 질문 (자동 실행 모드라 답이 없어 기본값으로 진행) |
| 회원 관리 (검색·필터·정렬·추가 모달·CSV) — HTML | Codex | 0 | 52/53 (1건은 위험/정보 알림 종류 차이) | 모달·검색 정상 |
| 주문 관리 (건수 카드·필터·서랍) — PHP, 강조색 #37AC96, 다크 | Claude Code | 0 (칸·서랍 너비만 지정) | 라이트 40/40 · 다크 40/40 | 서랍·다크 전환·유지 정상 |
| 서비스 설정 (탭·토글·선택칸) — HTML, 강조색, 다크 | Codex | 0 (강조색 덮기만) | 29/31 (2건은 카드 안 배치에 따른 원래 동작) | 선택 탭 강조색이 라이트·다크 모두 #37AC96 |
| 부트스트랩 5 그누보드 화면 입히기 | Claude Code | 0 | 42/42 | 모달 정상 (부트스트랩 JS 로 동작 유지) |
| 같은 화면 입히기 | Codex | 0 | 41/41 | 모달 정상 |

| 부트스트랩 화면: 원래 · Claude Code · Codex |
| --- |
| ![bootstrap](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/real-bootstrap-apply.webp) |

<details><summary>다른 화면</summary>

| Claude Code · PHP 주문 관리 (라이트 · 다크, 강조색) |
| --- |
| ![orders](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/real-claude-php-orders.webp) |

| Codex · 회원 관리 |
| --- |
| ![members](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/real-codex-members.webp) |

| Codex · 서비스 설정 (라이트 · 다크, 강조색 탭) |
| --- |
| ![settings](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/4/evidence/after/real-codex-settings-dark.webp) |

</details>

### 검증 중 찾아서 고친 것 (c3d8cbe)
- 다크 모드 강조색 토큰(`--c-accent-dark`·`--c-accent-bg-dark`)이 안내에 없었음 → 추가. 이후 Codex 가 안내대로 넣어 다크에서도 강조색 유지 확인
- 표 칸·입력칸·서랍·모달 너비는 내용에 맞게 정해도 된다는 규칙 명시
- 기준 캡처가 회전 아이콘 때문에 만들 때마다 달라짐 → 애니메이션을 끄고 찍음 (두 번 생성해 26장 동일)
- 규칙·안내가 바뀌어도 버전이 그대로였음 → 버전에 포함 (현재 `d1eafbaa996b`)

### 참고
- Codex 는 대화형에서는 질문하고 답을 기다립니다. 시험은 자동 실행(`codex exec`)이라 질문 후 기본값으로 진행했습니다
- 모달·서랍 같은 동작은 React 가 아닌 프로젝트에서 모양은 원본 그대로, 동작은 AI 가 프로젝트 방식대로 붙입니다 (이번 시험에서는 모두 정상 동작)
