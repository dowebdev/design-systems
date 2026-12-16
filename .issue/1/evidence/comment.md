## 추가 작업: 우리기획 브랜딩 · 카탈로그 탭

- **우리기획 표시**: 헤더에 WOORI 로고(시그니처 빨강 `#C93617`)와 "디자인 시스템", 사이트 이름을 "우리기획 디자인 시스템"으로 변경. 탭 아이콘은 로고의 W 모양
- **색 원칙**: 강조색은 무채색, 빨강은 로고·파비콘·목차 현재 위치 표시에만 (사용자 결정)
- **카탈로그 탭**: 전체 ↔ 디자인 시스템 탭을 눌러도 위쪽(제목·설명·검색)은 그대로 두고 목록만 바뀜. 주소·뒤로 가기·검색어 유지
- **속도**: `/_astro/` 파일 1년 브라우저 캐시 설정(`public/_astro/.htaccess`, 배포 후 적용). 운동화 흐름 가이드 사진 404 수정

| 첫 화면 (1280) | 첫 화면 (375) | 패턴 상세 (1280) |
| --- | --- | --- |
| ![첫 화면](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/home-1280.webp) | ![첫 화면 375](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/home-375.webp) | ![패턴 상세](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/ui-pattern-detail-1280.webp) |

빨간 박스가 로고 자리입니다. `npm run build` 통과, 라이트·다크 모두 확인, 콘솔 오류 0건.
