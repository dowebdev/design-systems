## 작업 리포트 — 우리기획_문서 → 사이트·MCP 자동 반영

화면 변화가 없는 작업이라 캡처 대신 실행 기록으로 남깁니다. (브랜치 `feat/6-ds-sync`)

### 무엇을 만들었나
- `npm run sync:ds [-- <slug>]`: 원본 폴더 받기 → 공개용 손질 → **공개 전 검사**(걸리면 사이트 파일 그대로, `파일:줄 [규칙]` 만 출력) → `public/catalog` 갱신 → 새 견본 카드 자동 등록 → MCP 패키지 재생성
- 손질·검사 규칙: 일반 규칙은 `scripts/ds-sync.config.json`, 고객 이름이 든 규칙은 비공개(`DS_PUBLISH_RULES` Secret 또는 `.ds-publish-rules.json`)
- 원본 커밋 기록: `public/catalog/<slug>/_ds_source.json`, MCP `manifest.json` 의 `source`
- `.github/workflows/sync-ds.yml`: 손 실행 버튼 · 평일 09:00 확인(원본 폴더가 그대로면 몇 초 만에 끝) · 원본 저장소 알림 → PR 자동 생성
- README: 원본 가져오기 절차 · 공개 전 검사 · 관리자 준비(토큰·Secrets·PR 허용)

### 처음 비교 (원본 efe4ec5 ↔ 사이트)
- Company: 같음 (사이트 전용 `entry.json` 만 다름, 원본의 `uploads/` 는 제외)
- Basic: ① 공개용 손질(고객 저장소 이름·사내 경로·이슈 번호 삭제) ② **원본이 더 새로움** (ItemButton·Chip·TextButton·Range, `components-items.html`)
- 기록: [before-diff.txt](https://github.com/dowebdev/design-systems/blob/main/.issue/6/evidence/before-diff.txt)

### 확인 결과
| 완료 기준 | 결과 |
|---|---|
| `sync:ds admin-basic` = 사이트와 같거나 원본 새 변경분만 다름 | 손질 뒤 바뀐 파일은 새 요소가 들어간 5개 + 새 카드 1개뿐. 나머지 34개는 바이트까지 같음 ([sync-diff-stat.txt](https://github.com/dowebdev/design-systems/blob/main/.issue/6/evidence/sync-diff-stat.txt)) |
| 금지 내용이 든 시험 변경 → 멈춤 | 고객 이름·`D:\` 경로를 넣은 사본으로 실행 → exit 2, `SKILL.md:31 [customer-1]` · `components/ui.css:1063 [drive-path]`, 사이트 파일 변화 없음 ([forbid-test.txt](https://github.com/dowebdev/design-systems/blob/main/.issue/6/evidence/forbid-test.txt)) |
| Basic·Company 모두 가져오기 | Company 내용 변화 0, 다시 실행해도 둘 다 변화 0 ([sync-rerun.txt](https://github.com/dowebdev/design-systems/blob/main/.issue/6/evidence/sync-rerun.txt)) |
| 고객 이름 남지 않음 | `public/catalog`·`public/ds` 전체 0건 ([forbidden-scan.txt](https://github.com/dowebdev/design-systems/blob/main/.issue/6/evidence/forbidden-scan.txt)) |
| MCP 패키지 | admin-basic `d1eafbaa996b → 792f243b4200`, 요소 13 → 14, 커밋된 파일 25개 sha256 모두 일치, 다시 만들어도 버전 같음 |
| `npm run build` | 통과 (707 페이지) |
| 원본 수정 → PR 자동 생성 | **아직** — 관리자 준비(토큰·Secrets·PR 허용) 뒤 Actions 손 실행으로 확인 |

### 남은 일
- 저장소 관리자: README "자동 가져오기 준비" 1~4
- 원본 저장소 알림 워크플로(선택): 지금은 평일 1회 확인 + 손 실행으로 충분
