<!-- 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다 -->

# 관리자 공통 요소 (basic)

사내 공통 관리자 디자인 시스템(basic)의 원본이다. 관리자 화면은 이 폴더의 요소와 속성만으로 모양을 정한다.

- **스타일은 이 폴더 한 곳에만 있다.** 값은 `tokens.css`, 요소 모양은 `ui.css`, 쓰는 법은 이 문서. 화면은 `style` 을 쓰지 않고(eslint 가 막음) 요소의 속성으로 고른다
- **같은 모양을 두 번 적지 않는다.** 맞는 요소·속성이 없으면 화면에서 해결하지 말고 이 폴더에 속성이나 요소를 더한 뒤 이 문서 표에 적는다
- **앱 데이터·앱 전용 색을 넣지 않는다.** 이 폴더는 다른 앱에서도 그대로 쓴다. 앱 전용 색은 앱 토큰 파일에서, 앱 전용 요소(예: 과정 배지)는 앱 폴더에서 이 요소를 감싸 만든다
- 불러오기: 토큰(`tokens.css`) → 요소 모양(`ui.css`) → 앱 스타일 순서. 아이콘은 Phosphor(`ph` 클래스)
- `import { Button, Row, Text } from "<이 폴더>"`
- 필요한 것: React 19 이상(`ref` 를 일반 속성으로 받는다), Phosphor 아이콘 CSS. Tailwind 를 쓰지 않는 앱은 `base.css` 를 토큰 다음에 불러온다

## 디자인 토큰 (`tokens.css`)

의미 색(`:root`)은 관리자 밖 화면도 읽고, 나머지(`.admin-root`)는 관리자 틀 안에서만 쓴다. 이름은 `--c-` 로 시작해 Tailwind 와 겹치지 않는다.

| 의미 | 글자·점 | 연한 배경 | 쓰는 곳 |
|---|---|---|---|
| 위험 | `--c-danger` #EF4444 | `--c-danger-bg` #FEF2F2 | 오류, 삭제, 취소 |
| 성공 | `--c-success` #4AA785 | `--c-success-bg` #E5F6EF | 완료, 발송 성공 |
| 경고 | `--c-warning` #C2570C | `--c-warning-bg` #FFF7ED | 확정 안내, 경고 문구 |
| 정보 | `--c-info` #3B82F6 | `--c-info-bg` #EFF6FF | 안내 |
| 보라 | `--c-violet` #8B5CF6 | `--c-violet-bg` #F4F1FB | 구분용 |
| 중립 | `--c-neutral` #667085 | `--c-neutral-bg` #F2F4F7 | 진행 중, 일반 |
| **강조** | `--c-accent` 기본 #000000 | `--c-accent-bg` 기본 #F2F4F7 | 고른 탭·강조 배지·장 번호 등. **앱마다 이 두 값만 바꾼다** |

- 테두리는 `--c-*-line`(글자색 30%, 강조는 `--c-accent-line` 이 강조색을 따라감). 이름표 기본 바탕 `--c-plain-bg`, 페이지 넘김 현재 쪽 `--c-indigo`, 차트 `--c-chart-*`·`--c-star`
- 중립(SnowUI): `--black-4~80` 투명도 단계, 바탕 `--bg-page|canvas|panel|hover|active|elev`(한 겹 올라온 면)·`--bg-scrim|scrim-strong`(가림막·사진 위 바탕), 글자 `--fg1|fg2|fg3|fg-disabled|fg-on-brand`, 선 `--border-subtle|default|strong`, 브랜드 `--color-brand`
- 글꼴: `font: var(--t-h1|h2|h3|body|sub|caption|micro)` + `-medium`(500)·`-strong`(600). 크기만 바꿀 때 `--fs-11~24`, 아이콘은 `--icon-12~40`
- 간격: `--s-2·4·6·8·10·12·16·20·24·28·32·40·48` (숫자 = px)
- 입력·버튼 높이: `--h-xs` 20 · `--h-sm` 32 · `--h-md` 36 · `--h-lg` 40 · `--h-cell` 30(표 칸 안 선택칸·모바일 필터 알약). 버튼·입력칸·선택칸은 같은 `size` 면 같은 높이다(sm 32·md 36·lg 40). 아이콘 버튼은 정사각형이라 따로(20·24·28·32·40)
- 둥글기: `--radius-sm` 4 · `-md` 8 · `-lg` 12 · `-xl` 16 · `-full`
- 그림자: `--shadow-sm` 토스트 · `-md` 팝오버 · `-lg` 떠 있는 메뉴. 줄 높이: `--lh-snug` 1.4. 움직임: `--ease-snap`·`--dur-1|2`

### 강조색 바꾸기

앱 토큰 파일에서 두 값만 덮는다. 공통 토큰을 먼저 불러온 뒤 앱 토큰을 불러와야 이긴다.

```css
:root { --c-accent: #37AC96; --c-accent-bg: #EBF7F4; }
```

### 다크 모드

`<html data-theme="dark">` 또는 `.admin-root` 에 `data-theme="dark"` 를 붙이면 색 토큰만 바뀐다(`tokens.css` 끝 블록). 요소와 속성은 그대로라 화면 코드에서 다크 모드를 따로 처리하지 않는다(견본: basic `preview/theme-dark.html`).

- 중립 투명도 단계(`--black-*`)가 흰색으로 뒤집혀 `hover`·`border` 같은 단계가 그대로 통한다. 브랜드는 흰색, 그 위 글자(`--fg-on-brand`)는 어두운색
- 의미 색은 밝게, 연한 바탕은 반투명으로 바뀐다. 차트 단계는 밝기 순서가 뒤집힌다
- 통계 카드(`MetricCard`)는 바탕색을 데이터로 받으므로, 다크 모드에서만 그 위에 `--card-lift` 만큼 밝기를 한 겹 얹는다
- 강조색을 바꾼 앱은 다크용 `--c-accent-dark`·`--c-accent-bg-dark` 도 앱 토큰에 둔다(없으면 흰색·반투명 흰색). 앱 전용 색도 다크 값이 필요하면 앱 토큰 파일에 같은 선택자로 더한다
- 화면에서 `#fff`·`--c-white` 를 바탕으로 쓰지 않는다. 올라온 면은 `--bg-elev`, 진한 바탕 위 글자는 `--fg-on-brand`

## 요소

클래스(`s-btn-*`·`s-icon-btn`·`s-input`·`s-select`·`s-checkbox-input`·`s-card`·`s-dot`·`s-badge`·`s-toggle`·`s-search`…)는 이 폴더 안에서만 쓴다. 요소는 `style` 을 받지 않고, 놓이는 자리는 아래 자리 속성(`mt`·`ml`·`w`·`flex`·`shrink`·`position` 등)으로 정한다.

| 요소 | 주요 속성 |
|---|---|
| `Button` | `variant` primary·outline·ghost·danger·plain(글자만), `size` xs 20·sm 32·md 36·lg 40, `icon`, `loading`, `tone` danger·muted, `block`. 비활성은 흐리게(0.5). 링크는 `buttonClass()` |
| `IconButton` · `Icon` | `icon`/`name`, `size`(버튼 xs 20·sm 24·md 28·lg 32·xl 40 / 아이콘 12·14·16·20·24·40), `tone`, 아이콘 `flip`(반 바퀴) |
| `FileButton` · `Toggle` | 파일 선택 버튼 · `checked` `label` |
| `ItemButton` | 목록 한 줄·카드를 통째로 누르는 버튼. `variant` card(테두리 카드, 기본)·menu(바탕 없는 메뉴 줄, 양쪽 정렬), card `size` md·sm, card `direction` column(제목 아래 설명, 기본)·row(아이콘·글자 한 줄), menu `active`(고른 줄). 올리면 바탕, 비활성은 흐리게 |
| `Chip` · `TextButton` | 누르는 칩(둥근 테두리, 자주 찾는 말) · 글자 버튼 `tone` muted(올리면 진하게, 기본)·info(올리면 밑줄), `gap` 4·6·8(아이콘과 글자 사이). 아이콘은 children |
| 모양 없는 버튼 | 사진·썸네일 줄처럼 안 내용이 모양인 버튼은 새 요소 없이 `Box`·`Row` 의 `as="button"` + `bare`(테두리·바탕·여백 0) + `clickable`·`cursor` |
| `Input` · `Textarea` · `Select` | `size` sm 32·md 36·lg 40(Input 기본 lg, Select 기본 md, 표 칸용 cell 30), `state` danger·invalid·warning, Input `filled`(바탕 한 단계 어둡게), Select `color` |
| `Range` | 범위 슬라이더(막대 색은 강조색). 너비는 `w` |
| `Checkbox` · `Radio` · `SearchInput` | Radio 는 글자를 children 으로 |
| `Tabs` | `variant` underline·pill·chip, `items`(key·label·icon·count), `accent`(고른 탭을 강조색으로) |
| `StatusDot` | `color`(상태표 색) + 글자. 글자 없으면 점만 |
| `Badge` | `tone` danger·success·warning·info·violet·neutral·accent·plain, `size` sm·md, `pill`. 데이터로 정해지는 색은 `color`·`bgColor` |
| `Field` · `FormField` · `SectionTitle` · `Divider` | 이름표 + 값 · 입력 이름표 · 묶음 제목 · 선 |
| `Card` · `CardHead` | `padding` none·sm·md·lg·empty. 안 배치 `flow` row·column, `cols`, `gap`, `align`, `justify`, `overflow`, `textAlign` |
| `Callout` · `EmptyState` · `TableStateRow` | 안내 상자(`tone`·`icon`) · 빈 안내(`compact`) · 표 안내 줄(`colSpan`·`loading`·`error`) |
| `Modal` · `Drawer` | `title` `footer` `tabs` `busy` `unsaved`(닫기 전 확인) `closeOnEsc` `lockScroll`, Modal 은 `width` `height` `split` `edge`. 저장 버튼 옆 닫기는 `useSafeClose`. Drawer 는 바깥을 누르면 닫히는데, `data-keep-overlay` 를 붙인 곳(옆에 떠 있는 패널 등)은 눌러도 그대로 |
| `MetricGrid` · `MetricCard` · `StatCard` | 통계 카드. `filter` 를 주면 누르는 필터 카드 - 값 카드 `{ value, current, onChange }` 는 누르면 거르고 강조, 다시 누르면 해제(`all`), '전체' 카드는 `value: "all"` 또는 여러 조건을 푸는 `{ reset, filtering }` |
| `TableToolbar` · `ToolbarSpacer` · `ToolbarCount` | 표 위 도구 줄 |
| `Pagination` · `PerPageToggle` | 페이지 넘김(`page` `totalPages` `onPageChange`, 1쪽뿐이면 안 보임) · 한 쪽 건수 20·50·100 돌리기(`value` `onChange`) |
| `ColumnFilter` · `CycleFilter` · `SortHeader` | 표 머리글 필터. 열 필터는 메뉴(`options` 에 `count` 를 주면 개수 표시, `locked` 면 메뉴 없이 지금 값만), 선택지 2개 이하는 누를 때마다 돌기, 날짜는 내림·오름차순. `variant="pill"` 이면 모바일 카드 목록 위 알약 모양. 전체 값은 `ALL` |
| `ResetFiltersButton` · `facetFilter` | 필터 모두 해제(`visible`) · 여러 필터를 함께 걸고 조건별 개수를 세는 도우미(`filtered`·`count(key, value)`) |

- 관리자 화면(ui 밖)에서는 `<button>`·`<input>`·`<select>`·`<textarea>` 를 직접 쓰지 않는다(eslint `react/forbid-elements`). 화면에 안 보이는 입력처럼 꼭 필요하면 그 줄에 `eslint-disable-next-line` 과 이유
- 사용 기록용 이름: `Modal`·`Drawer` 의 `ev`, `Tabs` 의 `items[].ev` 는 `data-ev` 로 들어간다. 모양과 상관없고 분석·자동 시험이 요소를 찾는 데 쓴다

## 배치·글자 요소

속성 하나가 CSS 속성 하나로 그대로 옮겨지며, 준 속성만 들어간다(`props.ts`).

| 요소 | 무엇 |
|---|---|
| `Box` | 바탕 요소(기본 div). `as` 로 태그(span·p·td·ul·img·button·form·main·fieldset·legend·details·summary·canvas 등), `display`·`direction`·`cols`. 데이터로 계산되는 값은 `vars`(CSS 변수만, 받는 쪽은 그 화면 CSS 모듈) |
| `Row` · `Stack` | 가로 줄(flex) · 세로 묶음(flex column). `inline` 이면 inline-flex |
| `Grid` | 그리드. `cols` 숫자면 같은 너비 n칸, 글자면 grid-template-columns |
| `Text` · `Muted` | 글자(기본 span). 문단은 `as="p"` + `m={0}` · 작고 흐린 안내 글자(sub·muted) |
| `ProgressBar` | 진행 막대 - `value`(%) `color`(데이터 색) 또는 `fill`(단계) `track` `h` `motion`(ease·snap·spring 차오르는 움직임) |
| `ScrollX` · `VDivider` | 넓은 표 감싸개(가로 스크롤) · 세로 구분선 |

| 속성 묶음 | 속성 | 값 |
|---|---|---|
| 자리 `LayoutProps` (모든 요소) | `m` `mt` `mb` `ml` `mr` | 간격 단계 2·4·6·8·10·12·16·20·24·28·32·40·48·0·"auto". `m={[4, 0, 2]}` 은 CSS 순서. 앞 요소 쪽으로 당길 때 음수 단계 `mb={-12}` |
| | `w` `minW` `maxW` `h` `minH` `maxH` | 숫자(px)·글자 - 표 칸·사진처럼 내용이 정하는 크기 |
| | `flex` `grow` `shrink` `basis` `self` `gridCol` | flex·grid 자식 |
| | `position` `top` `right` `bottom` `left` `inset` `z` | 위치 |
| 안 배치 `FlowProps` | `gap` `rowGap` `colGap` `align` `justify`(between·around…) `wrap` | 간격은 단계 |
| 상자 `SurfaceProps` | `p` `px` `py` `pt` `pb` `pl` `pr` | 간격 단계 |
| | `bg` · `hoverBg` | page·canvas·panel·hover·active·border·subtle·transparent, 의미 색 연한 바탕 danger·success·warning·info·violet·neutral·accent, 진한 바탕 brand·accent-solid·danger-solid·info-solid·warning-solid·strong·ink·tip · 마우스를 올리면 바뀌는 바탕 |
| | `radius` · `border` `borderTop`… · `borderWidth` · `dashed` · `ring` · `bare` | sm·md·lg·xl·full · default·subtle·strong·secondary·chart·danger·accent·*-line · 1·2 · 점선 · 안쪽 1px 테두리 · 브라우저 기본 모양 없애기(button·fieldset) |
| | `shadow` | sm 토스트 · md 팝오버 · lg 떠 있는 메뉴 (`--shadow-*`) |
| | `overflow` `overflowX` `overflowY` `contain` `clickable` `cursor` `dim` | 넘침·안쪽 스크롤 가두기·누르는 커서(pointer)·그 밖 커서(default·zoom-in·zoom-out)·흐림(0.5) |
| | `fit` `fitPos` `ratio` `listNone` `fixedTable` `valign` `noEvents` `anchor` `animateWidth` | 사진 채우기·보일 자리("50% 15%")·비·목록 점·표 고정 폭·세로 정렬·마우스 통과·기준점 맞춤(center·above·middle)·너비 움직임 |
| 글자 `TextProps` | `size` + `weight` | h1·h2·h3·body·sub·caption·micro + regular·medium·strong·bold(700) → `--t-…` (size 없이 weight 만 주면 굵기만) |
| | `fs` · `tone` · `leading` | 글자 크기만 11~24 · default·secondary·muted·disabled·danger·success·warning·info·violet·neutral·accent·brand·on-brand·white·inherit · 줄 높이 snug(1.4) |
| | `textAlign` `ws`(nowrap·pre·pre-line·normal) `truncate` `ellipsis` `clamp` `breakWord` `wordBreak` `tabular` `underline` `noDecoration` | 정렬·줄바꿈·한 줄 …·줄바꿈 둔 채 …·n줄 …·낱말 나누기(keep-all·break-all·break-word) |
| 데이터 색 | `color` · `bgColor` | 상태표·차트처럼 데이터로 정해지는 색만. 단계로 되면 `tone`·`bg` |

## 틀 (`ui.css`)

관리자 틀도 공통이다: 셸(`admin-shell`)·사이드 메뉴(`admin-sidebar`·`s-nav-item`)·상단바(`admin-topbar`·`admin-crumb`)·본문(`admin-content`)·하단 메뉴(`admin-bottom-nav`)·표(`s-tbl`)·열 필터(`s-col-filter`·`s-col-menu`)·페이지 넘김(`s-pg`)·일괄 선택 줄(`s-batch-bar`)·2·3열 그리드(`s-grid-2col|3col`)·모바일/데스크탑 전용(`hide-mobile`·`show-mobile`·`s-only-desk|mob`)·인쇄 제외(`no-print`). 앱은 메뉴 내용만 채운다.

## 화면 옆 CSS 모듈

속성으로 안 되는 그 화면만의 한 번짜리(애니메이션·SVG·토큰 밖 숫자)만 화면 옆 CSS 모듈(`<파일>.module.css`)에 클래스로 두고 값은 토큰을 쓴다. 앱 저장소의 검사 스크립트가 공통 속성으로 쓸 수 있는 선언이나 여러 파일에 같은 묶음이 있으면 실패시킨다. 속성을 받지 못하는 요소(next/link·next/image·SVG)만 규칙 위 주석에 `allow: 이유`. 같은 검사가 `ui.css`·앱 CSS 안에서도 같은 선언 묶음이 두 번 적히면 실패시킨다(같은 `@media` 조건끼리 비교) - 선택자를 묶거나 요소로 바꾼다.
