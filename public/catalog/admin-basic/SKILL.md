---
name: 관리자 디자인 시스템 (basic)
description: 사내 공통 관리자 디자인 시스템. 관리자·백오피스·대시보드·설정·목록과 표 위주 화면을 만들 때 쓴다. 공통 React 요소(Button·Card·Modal·Row·Stack·Text 등)와 토큰으로만 모양을 정하고 화면에서 스타일을 다시 적지 않는다. 마케팅 페이지·강한 색·그라데이션이 필요한 화면에는 쓰지 않는다.
---

# basic 으로 관리자 화면 만들기

## 먼저 읽기

1. `components/README.md` - 요소·속성·토큰 표 (무엇이 있는지)
2. `preview/*.html` - 요소별 변형 견본 (어떻게 보이는지)

## 규칙

- 화면 코드에 `style` 을 쓰지 않는다. 배치·글자·상자는 `Row`·`Stack`·`Grid`·`Box`·`Text`·`Muted` 의 속성(`gap={8}`·`mt={4}`·`size="sub"`·`tone="muted"`·`p={[12, 16]}`·`radius="md"`…)으로 고른다
- 값은 토큰 단계만: 간격 2·4·6·8·10·12·16·20·24·28·32·40·48, 글자 h1·h2·h3·body·sub·caption·micro(+medium·strong), 색 tone(default·secondary·muted·danger·success·warning·info·violet·neutral·accent…). 숫자 px·색 코드를 새로 적지 않는다
- 버튼·입력·배지·카드·모달·표 도구 줄·통계 카드는 해당 요소를 쓴다. 비슷한 모양을 화면에서 새로 만들지 않는다
- 맞는 요소·속성이 없으면 화면에서 해결하지 말고 원본(`src/components/admin/ui`)에 속성이나 요소를 더한 뒤 `components/README.md` 표에 적는다. 그 화면에만 있는 한 번짜리(애니메이션·SVG)만 화면 옆 CSS 모듈에 두고 값은 토큰을 쓴다
- 상태·차트처럼 데이터로 정해지는 색만 `color`·`bgColor` 로 넘긴다
- 강조는 `tone="accent"`·`bg="accent"`·`Badge tone="accent"`·`Tabs accent`. 앱의 브랜드 색은 `--c-accent`·`--c-accent-bg` 두 토큰으로 바꾼다(기본 검정)
- 다크 모드는 `data-theme="dark"` 만 붙인다. 화면에서 흰색·검정을 바탕이나 글자에 직접 쓰지 않는다(올라온 면 `--bg-elev`, 진한 바탕 위 글자 `--fg-on-brand`)
- 앱 전용 요소(예: 서비스 고유의 상태 배지)는 앱 폴더에서 공통 요소를 감싸 만든다. 공통 폴더에 앱 데이터·앱 색을 넣지 않는다

## 틀

관리자 화면은 `.admin-root` 안에 둔다. 셸 `admin-shell`(사이드 메뉴 212px | 본문), 본문 `admin-content`, 표 `s-tbl` 클래스는 `ui.css` 에 있다(견본: `preview/components-shell.html`). 페이지 넘김은 `Pagination`·`PerPageToggle`, 표 머리글 필터는 `ColumnFilter`·`CycleFilter`·`SortHeader` 요소를 쓴다(클래스를 직접 쓰지 않는다). 아이콘은 Phosphor(`Icon name="plus"`). React 19 이상.

## 시안·견본을 HTML 로 만들 때

`preview/_card.js` 를 불러오면 글꼴·토큰·요소 모양·React·`window.BasicUI` 가 준비된다. `card(({ h, ui }) => h(ui.Button, { variant: "primary" }, "저장"))` 처럼 요소로만 그린다.
