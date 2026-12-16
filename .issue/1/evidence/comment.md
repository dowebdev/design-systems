## 추가 작업 요약

요청하신 세 가지를 반영했습니다.

1. **상단 헤더 통일**: UI 패턴 영역도 사이트 헤더(카탈로그 · 비교 · UI 패턴)를 씁니다. 원본의 패턴 검색(Ctrl K)과 작은 화면 메뉴는 헤더 아래 줄로 옮겼습니다. 480px 이하 화면에서는 헤더에 로고만 보여 버튼이 잘리지 않습니다.
2. **테마 설정 공유**: 라이트·다크 선택을 카탈로그와 UI 패턴 영역이 같은 저장값으로 기억합니다.
3. **검색 노출 개선**: 페이지마다 고유한 제목·설명·canonical 주소가 붙고, JavaScript 를 실행하지 않는 검색엔진도 패턴 설명·쓰임새 가이드·관련 링크를 읽을 수 있습니다. 사람에게는 원본 화면만 보입니다.

## 변경 후 화면

| 패턴 상세 (1280) | UI 패턴 목록 (375) | 첫 화면 (375) |
| --- | --- | --- |
| ![패턴 상세 - 후](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/ui-pattern-detail-1280.webp) | ![UI 패턴 목록 375 - 후](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/ui-pattern-list-375.webp) | ![첫 화면 375 - 후](https://raw.githubusercontent.com/dowebdev/design-systems/main/.issue/1/evidence/after/home-375.webp) |

빨간 박스가 바뀐 구간입니다. 변경 전 화면은 첫 리포트에 있습니다.

## 검증

- `npm run build` 통과 (페이지 707개)
- 브라우저 점검: UI 패턴 페이지에서 테마를 바꾸면 첫 화면에도 같은 테마가 적용되고, 반대 방향도 같음. 앱 안에서 다른 패턴으로 이동하면 탭 제목이 그 패턴 이름으로 바뀜
- 카탈로그 · 비교 · 디자인 시스템 상세 · UI 패턴 목록 · 개념 · 전체 주제 · 비교 · 흐름 가이드 페이지에서 콘솔 오류 0건
- 빌드 결과: `/ui-pattern/patterns/accordion/` 의 제목은 "아코디언 Accordion · UI 패턴 · Design Systems"이고, canonical 은 `https://design.doweb.kr/ui-pattern/patterns/accordion/`

## 남은 이슈

- 배포 시 올릴 파일이 약 3,500개 늘어남 (`dist` 31MB → 77MB)
- 사이트맵(sitemap.xml)은 아직 없음. 필요하면 별도 이슈로
