# 관리자 대시보드 예제 (Company)

`components/` 의 요소만으로 조립한 관리자 화면 예제다. 이 화면에는 스타일이 한 줄도 없다 — 모양은 `components/ui.css`, 요소는 `components/company-ui.js`(원본 `company-ui.mjs` 에서 만든 견본용 묶음)에서 온다.

## 보기

`index.html` 을 브라우저로 바로 연다. React 18 UMD 는 unpkg 에서 받고, 글꼴·아이콘·요소는 이 저장소 파일을 쓴다.

## 쓰인 요소

- `AdminLayout` — 틀 (사이드바 + 상단바 + 본문 머리 + 본문 + 하단)
- `Sidebar` — 메뉴 두 묶음, 배지, 하위 메뉴, 고른 메뉴(`activeKey`)
- `Navbar` · `ContentHeader` · `Footer`
- `SmallBox` ×4 — KPI 타일
- `Card` + `Toolbar` + `Table` + `Tag` + `Pagination` — 최근 주문 목록
- `Card` + `Table` + `Checkbox` — 할 일
- `InfoBox` ×3, `Card` + `Progress` — 오른쪽 현황

요소·속성은 `../../components/README.md` 의 표를 본다.
