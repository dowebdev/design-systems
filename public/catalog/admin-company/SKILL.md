---
name: adminlte-design
description: Use this skill to generate well-branded interfaces and assets for the AdminLTE v3 admin dashboard system, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

## 필수 사전 숙지

프로젝트에 이 디자인 시스템을 적용하기 전에 **반드시 아래 순서로 파일을 읽고 숙지**하세요:

1. **`CHECKLIST.md`** — 적용 검증 체크리스트. 전역 토큰, 타이포그래피, 레이아웃, 컴포넌트(버튼/태그/테이블/페이지네이션/카드/모달/폼), 페이지별 확인 항목이 정리되어 있습니다. **적용 전 전체를 읽고, 적용 후 항목별로 검증**하세요.
2. **`README.md`** — 브랜드 보이스, 비주얼 파운데이션, 아이콘 규칙
3. **`colors_and_type.css`** — 디자인 토큰 (CSS 변수). 색상, 타이포, 간격, 그림자, 레이아웃 수치
4. **`components/README.md`** — 요소·속성 사용표. 화면은 이 요소와 속성으로만 만들고, 모양을 새로 적지 않는다

## 적용 워크플로우

### 신규 프로젝트 적용 시

1. `CHECKLIST.md`를 처음부터 끝까지 읽어서 적용할 항목을 파악
2. `colors_and_type.css` 토큰을 프로젝트에 매핑 (CSS 변수 또는 프레임워크 테마)
3. 레이아웃(사이드바, 네비바, 콘텐츠 영역) 적용
4. 컴포넌트별 스타일 적용 (버튼, 태그, 테이블, 모달 등)
5. `CHECKLIST.md`로 항목별 검증 — 빠진 것 없는지 확인
6. 디자인 시스템과 다르게 적용한 부분은 프로젝트의 `docs/design-system-updates.md`에 기록

### 주의사항

- **CSS-in-JS 프레임워크 (Ant Design v5 등)**: CSS 오버라이드가 먹히지 않는 경우가 있음. ConfigProvider 테마 토큰을 우선 사용하고, CSS `!important`는 보조적으로 사용
- **폰트 사이즈**: 관리자 화면은 UI 컴포넌트 14px 기준. 디자인 시스템의 16px base는 일반 사이트용
- **hover 상태**: 반드시 모든 버튼 타입(primary, default, danger, link)의 hover 상태를 실제 브라우저에서 확인. 특히 danger 버튼 hover 시 텍스트 색상이 변하지 않는지 체크. 검사 상태 버튼은 `.ant-btn.insp-btn-*:not(:disabled):hover` 수준의 높은 CSS 우선순위 필요
- **태그 기본값**: color prop이 없는 `<Tag>`도 디자인 시스템 스타일이 적용되는지 확인
- **폼 전환 기준**: 필드 6개 이하 → 모달(480px), 7개 이상 → 드로워(720px, embedded), 페이지 레벨 폼은 2~3열 Row/Col 레이아웃
- **뷰 모드 우선**: 상세 페이지는 읽기 전용(Descriptions)으로 먼저 표시, 편집 버튼으로 Form 전환
- **드로워 패턴**: 너비 720px, destroyOnClose 필수, embedded prop으로 page-box 생략

## 파일 구조

- `CHECKLIST.md` — 적용 검증 체크리스트 (필수 선독)
- `README.md` — 브랜드 보이스, 비주얼 파운데이션, 아이콘
- `styles.css` — 진입점 하나 (글꼴 + 토큰 + 요소 모양)
- `colors_and_type.css` — 디자인 토큰 (CSS 변수). 값의 유일한 출처
- `components/ui.css` — 요소 모양 전부 (클래스 `c-…`)
- `components/company-ui.mjs` · `company-ui.d.mts` — React 요소 원본(ES 모듈). 앱은 이 파일을 import 한다
- `components/company-ui.js` — 견본·시안용 묶음 (`window.CompanyUI`, 원본에서 생성 — 직접 고치지 않는다)
- `components/README.md` — **요소·속성 사용표** (화면을 만들 때 이 표의 요소·속성만 쓴다)
- `fonts/fonts.css` — Pretendard 웹폰트 + Font Awesome
- `assets/` — 로고, 아바타 이미지
- `preview/` — 요소별 견본 카드 (모두 `components/` 요소로 그림)
- `ui_kits/adminlte/index.html` — 요소만으로 조립한 대시보드 예제
- `tools/build-meta.mjs` — `_ds_manifest.json`·`_adherence.oxlintrc.json` 재생성

## 모드별 동작

- **프로토타입/목업**: `styles.css` + React 18 UMD + `components/company-ui.js` 를 불러와 `window.CompanyUI` 요소로 그린다 (예: `ui_kits/adminlte/index.html`). 새 CSS·색·px 를 쓰지 않는다
- **프로덕션 코드**: React 앱이면 `components/company-ui.mjs` 를 import 해 요소를 그대로 쓰고, Ant Design 앱이면 `components/README.md` 의 대응표대로 토큰을 매핑한 뒤 `CHECKLIST.md`로 검증
- **스킬만 호출 시**: 사용자에게 무엇을 만들지 질문하고, 전문 디자이너로서 HTML 또는 프로덕션 코드 출력
