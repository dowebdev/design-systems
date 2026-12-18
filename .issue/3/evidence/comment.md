## 작업 리포트 — 원문 한글 깨짐 해결

운영 Apache 가 `.md` 를 charset 없이 `text/markdown` 으로 보내 브라우저가 인코딩을 짐작했습니다. `public/catalog/.htaccess` 로 /catalog/ 아래 글 파일을 UTF-8 로 보내게 했습니다. ([PR #20](https://github.com/dowebdev/design-systems/pull/20), 배포 완료)

| 전 (운영, 같은 주소) | 후 |
|---|---|
| ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/3/evidence/before-raw-md.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/3/evidence/after-raw-md.webp) |

### 확인 (배포 후 실제 주소)
- `/catalog/admin-basic/SKILL.md` → `Content-Type: text/markdown; charset=utf-8`, 브라우저 한글 정상
- `/catalog/admin-basic/components/ui.css` → `text/css; charset=utf-8`
- MCP 설치 파일 25개 응답 200, 체크섬 불일치 0 (본문 바이트 그대로)
- 홈·Company 상세·/ai/ 200
- 배포 전 운영 서버 임시 폴더에서 먼저 시험(시험 뒤 삭제). 서버 루트 .htaccess 는 손대지 않음
