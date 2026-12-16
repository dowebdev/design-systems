## 최종 상태 (PR 직전)

UI 패턴 이식 이후 받은 요청을 모두 반영한 최종 상태입니다.

| 영역 | 내용 |
| --- | --- |
| 메뉴 구조 | 로고 = 사이트 홈(디자인 시스템·UI 패턴 안내). 상단 메뉴는 `디자인 시스템 · UI 패턴`. 비교는 메뉴에서 숨김(`/compare/` 페이지는 유지) |
| 디자인 시스템 | `/design-system/` 에 디자인 시스템만 표시. 탭은 유형별(`전체 / 관리자 / …`), 항목의 분류에서 자동 생성, 주소 `?type=`. 탭을 바꿔도 위쪽은 그대로 |
| 브랜딩 | WOORI 로고(빨강 `#C93617`) + "Design Systems". 강조색은 무채색, 빨강은 로고·파비콘·목차 현재 위치에만. 사이트 이름 "우리기획 디자인 시스템" |
| UI 패턴 | 원본 그대로(노란 포인트 유지), 사이트 헤더·테마 공유, 페이지별 제목·설명·검색엔진용 요약 |
| 기타 | 제목 아래 설명 문장별 줄바꿈, `/_astro/` 1년 캐시 설정(배포 후 적용), 운동화 가이드 사진 404 수정 |

| 홈 (1280) | 홈 (375) | 디자인 시스템 유형 탭 |
| --- | --- | --- |
| ![홈](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/home-1280.webp) | ![홈 375](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/home-375.webp) | ![유형 탭](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/admin-basic-1280.webp) |

### 검증
- `npm run build` 통과 (페이지 707개)
- 빌드본 UI 패턴 페이지 685개 × 라이트·다크 자동 점검: 콘솔 오류 0 (사진 404 1건은 수정)
- 탭 전환·뒤로 가기·검색어 유지·테마 공유 브라우저 확인
