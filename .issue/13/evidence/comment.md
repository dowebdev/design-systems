## 작업 리포트 — README "한눈에 보기"

README 맨 위(소개 표 바로 아래)에 직원·관리자용 요약을 넣었습니다. 그림은 GitHub 에서 바로 그려지는 Mermaid 입니다. (브랜치 `docs/13-readme-overview`)

| 절 | 내용 |
|---|---|
| 무엇이 있나 | 구성 그림(원본 → 사이트·MCP → 직원 AI → 작업물) + 구성 표 |
| 직원 사용법 (3단계) | 등록 명령 2줄, 부르는 말, AI 동작 순서도, 디자인 시스템별 사용 가능 표 |
| 고치거나 새로 만들 때 | 흐름도(자동 칸 파랑 / 사람 칸 노랑 / 멈춤 빨강) + 할 일 표, 기존 절 링크 |
| 운영 서버 배포 | 수동 SFTP 순서 4단계 (서버 주소·계정은 적지 않음) |
| 꼭 기억할 것 | 고객 이름 규칙, PDF 등 멈춤, 삭제 처리, 토큰 2개 2027-12-17 만료 |

### 화면 (GitHub 렌더링, 커밋 550ae30)
| 무엇이 있나 | 직원 사용법 |
|---|---|
| ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/13/evidence/after-1.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/13/evidence/after-2.webp) |
| **고치거나 새로 만들 때** | **꼭 기억할 것** |
| ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/13/evidence/after-3.webp) | ![](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/13/evidence/after-4.webp) |

### 확인
- 그림 3개 모두 GitHub 에서 그려짐 (처음엔 그림 속 이모지 때문에 2개가 "Unable to render" → 이모지 제거, 첫 그림은 글자 겹침이 있어 위아래 배치로 변경)
- 서버 주소·계정·고객 이름 없음, `npm run build` 통과
- 기존 절 링크(#디자인-시스템-원본-가져오기 등) 연결
