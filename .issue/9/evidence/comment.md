## 작업 리포트 — 원본 폴더 + site.json 만으로 등록 · 즉시 알림

화면 변화가 없는 작업이라 캡처 대신 실행 기록으로 남깁니다. (사이트 브랜치 `feat/9-ds-site-json`, 원본 브랜치 `feat/design-systems-site-json`)

### 무엇이 바뀌나
- **디자인 시스템 = 원본에서 `site.json` 이 있는 폴더.** `sync:ds`·Actions 가 스스로 찾음 (`scripts/ds-sync.config.json` 의 목록·사이트 전용 파일 목록 삭제)
- `site.json` = `slug` + `entry`(사이트 소개) + `package`(선택, MCP). 가져올 때 `entry.json`·`ds-package.json` 으로 만들고 공개 전 검사도 받음(slug 포함)
- 견본 카드 목록 `_ds_manifest.json` 은 원본에서 → Company 원본 목록 변경도 반영
- 원본에서 사라진 디자인 시스템은 알리고 지우지 않음, 목록에 없는 견본은 알림
- 원본 저장소에 알림 워크플로 → 원본이 바뀌면 바로 사이트 쪽 Actions 실행 (평일 09:00 확인은 놓친 알림 대비)

### 처음 상태
[before.txt](https://github.com/dowebdev/design-systems/blob/main/.issue/9/evidence/before.txt) — 원본에 새 폴더+site.json 을 넣어도 무시됨, 사이트 전용 파일 5개를 이 저장소에서 손으로 관리, Company 원본 `_ds_manifest.json` 무시

### 확인 결과 ([after.txt](https://github.com/dowebdev/design-systems/blob/main/.issue/9/evidence/after.txt))
| 완료 기준 | 결과 |
|---|---|
| 이전 뒤 결과 = 지금 사이트 | Basic·Company `site.json` 을 넣은 원본으로 실행 → 내용 변화 0 (entry.json 은 이번 PR 에서 같은 내용·생성 서식으로 정리), Basic MCP `792f243b4200` 그대로 |
| 이전 전 원본에서도 안전 | site.json 없는 지금 원본 → 사이트 파일 변화 0, "원본에서 찾지 못함" 알림만 |
| 새 디자인 시스템 | 시험 폴더+site.json → `public/catalog/web-test` 생성, `npm run build` 통과(`/design-system/web-test/`), 목록에 없는 견본 알림 |
| Company 원본 목록 반영 | 원본 `_ds_manifest.json` 수정 → 사이트에 반영 |
| site.json 금지 내용 | 고객 이름 → exit 2 `entry.json 5줄 [customer-1]`, 사이트 변화 없음 |
| slug 오류 | 대문자·공백 / 다른 폴더와 겹침 → 멈춤 |
| 정기 확인이 새 폴더 감지 | check 잡을 CI 처럼(자격 증명 도우미 없이) 실행: 지금 원본 → `run=false`, site.json 커밋한 원본 → 두 slug 감지 |
| 원본 변경 → 자동 PR | **merge 뒤 확인** (아래 순서) |

### 준비 (계정 주인 권한, 완료)
- 알림 토큰: design-systems 저장소만 · Contents 읽기·쓰기 · 2027-12-17 만료 → 우리기획_문서 Secret `DS_NOTIFY_TOKEN`. 알림 시험 204, 다른 저장소 읽기 거부(404)

### merge 순서
1. 이 저장소 PR (원본에 site.json 이 없는 동안은 아무것도 바꾸지 않음)
2. 우리기획_문서 PR → 알림으로 Actions 실행 → "원본 커밋만 바뀜" PR(내용 변화 0) 확인
3. 원본에 시험 폴더를 올려 새 디자인 시스템 PR 확인 → 원본·PR 정리
