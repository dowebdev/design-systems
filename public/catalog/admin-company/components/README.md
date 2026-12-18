# 관리자 공통 요소 (Company)

AdminLTE v3 기반 관리자 디자인(Company)의 요소 원본이다. 관리자 화면은 이 폴더의 요소와 속성만으로 모양을 정한다.

- **스타일은 한 곳에만 있다.** 값은 `../colors_and_type.css`(토큰), 요소 모양은 `ui.css`, 쓰는 법은 이 문서. 화면·견본은 `style` 을 쓰지 않고 요소의 속성으로 고른다
- **같은 모양을 두 번 적지 않는다.** 맞는 요소·속성이 없으면 화면에서 해결하지 말고 `ui.css`·`company-ui.mjs` 에 속성이나 요소를 더한 뒤 이 표에 적는다. 그다음 `node tools/build-meta.mjs` 로 생성 파일을 다시 만든다
- **앱 데이터를 넣지 않는다.** 메뉴·사용자·문구는 모두 속성으로 받는다
- 클래스는 `c-` 로 시작한다. Bootstrap·Ant Design 을 같이 쓰는 앱과 이름이 겹치지 않는다
- 아이콘은 Font Awesome(`fonts/` 에 로컬 포함). 아이콘 속성은 `"fas fa-plus"` 처럼 클래스 전체를 넣는다

## 파일

| 파일 | 무엇 |
|---|---|
| `ui.css` | 요소 모양 전부 + 관리자 틀(사이드바·상단바·본문·하단) |
| `company-ui.mjs` | React 요소 **원본**(ES 모듈, `"use client"`). 앱은 이 파일을 import 한다 |
| `company-ui.d.ts` | 타입 원본 |
| `company-ui.d.mts` | `.mjs` 용 타입 — **생성됨**(`company-ui.d.ts` 사본) |
| `company-ui.js` | 빌드 없는 HTML 견본·시안용 묶음(`window.CompanyUI`) — **생성됨**, 직접 고치지 않는다 |
| `../styles.css` | 진입점 하나 - 글꼴 + 토큰 + `ui.css` |

## 불러오기

**React 앱(Vite·Next 등)** - React 18 이상. `styles.css`·`colors_and_type.css`·`fonts/`·`components/` 를 폴더 구조 그대로 앱의 한 폴더로 옮기고 `company-ui.mjs` 를 import 한다(Vite 6 + React 18 빌드·실행, TypeScript 타입 검사로 확인). Next.js App Router 는 `"use client"` 가 붙어 있어 클라이언트 요소로 쓰인다.

```tsx
import "@/design/company/styles.css";
import { AdminLayout, Sidebar, Card, Table, Button } from "@/design/company/components/company-ui.mjs";

<Card title="회원 목록" accent="primary">
  <Button icon="fas fa-plus">회원 등록</Button>
</Card>
```

**HTML 견본·시안** - `styles.css`, React 18 UMD, `components/company-ui.js`(생성된 견본용 묶음) 순서로 불러오고 `window.CompanyUI` 로 그린다(예: `../preview/_card.js`, `../ui_kits/adminlte/index.html`).

**React 를 안 쓰는 앱(PHP·그누보드 등)** - `styles.css` 만 불러오고 견본이 만드는 HTML(클래스)을 그대로 쓴다. 클래스 구조는 `company-ui.mjs` 의 각 요소에 있다.

## 색 묶음 `tone`

버튼·배지·태그·KPI 타일·정보 상자·진행 막대·카드 위 막대가 같은 값을 받는다.

`primary` · `secondary` · `success` · `info` · `warning` · `danger` · `light` · `dark` · `purple` · `default`(회색 #6c757d - 태그 기본)

warning·light 는 진한 글자, 나머지는 흰 글자가 자동으로 붙는다.

## 요소

| 요소 | 주요 속성 |
|---|---|
| `Button` | `variant` 8색 + `default`(흰 바탕·회색 테두리, 올리면 파랑) + `link`(글자만), `outline`, `size` lg·sm·xs, `icon`, `block`, `disabled`. 글자는 14px(`--btn-font-size`) |
| `InspectionButton` | 검사 상태 `status` pass(합격)·fail(불합격)·pending(대기), `selected`(채운 모양). 기본은 테두리, 올리면 채워진다 |
| `Badge` | 숫자·짧은 표시. `tone`, `pill`, `soft`(연한 바탕) |
| `Tag` | 상태 이름표. `tone`(없으면 회색), `soft`, `icon` |
| `Alert` | `tone` success·info·warning·danger, `title`(앞 굵은 글자) |
| `Card` | `title` `icon`, `accent`(위 3px 색 막대), `tools`(접기·닫기), `extra`(머리 오른쪽 요소), `variant="section"`(그림자 없는 연한 바탕), `flush`(본문 여백 0), `footer` |
| `SmallBox` | 대시보드 KPI 타일. `value` `suffix`(작은 위첨자) `label` `tone` `icon`, `more`(아래 링크 글자 - 없으면 줄 없음) |
| `InfoBox` | 아이콘(색 바탕) + `label` + `value` |
| `Progress` | `value`(0~100) `tone` `size="sm"` |
| `Skeleton` | 불러오는 중 자리. `shape` line·title·circle·button, `width` 90·75·60·40(%) |
| `EmptyState` | 데이터 없음. `icon` `message` `action` |
| `Tooltip` | `text` `placement` top·bottom. 올리거나 포커스하면 보인다(`open` 은 견본용 항상 표시) |
| `Input` · `Textarea` · `Select` | 14px, 포커스 파란 테두리 + 링. `invalid`, `readOnly`(연한 회색 바탕). Select 는 `options`(글자 또는 `{ value, label }`) |
| `Checkbox` · `Radio` | 글자는 children |
| `Toggle` | `checked` `onChange(next)` `disabled` `label` |
| `SearchInput` | 돋보기 아이콘 + 입력 (최대 320px) |
| `FormField` | 이름표 + 입력. `layout` stack(위아래, 모달)·inline(왼쪽 이름표, 페이지·드로워), `labelWidth` 120·96, `full`(격자 한 줄 전체), `required` `help` `error` |
| `FormGrid` · `FormActions` | 폼 격자 `cols` 1·2·3 · 버튼 줄(오른쪽 정렬, 취소/목록으로 → 삭제 → 저장) |
| `Table` | `columns`(`key` `title` `align` `render`) `rows` `rowKey`, 줄무늬·올림 기본 켬(`striped` `hover`), `onRowClick`, 빈 목록이면 `empty`(기본 EmptyState) |
| `Descriptions` | 상세 보기(읽기 전용 표). `items`(`label` `value` `full`) `columns` 1·2 |
| `Pagination` | `page` `totalPages` `onChange`, 보일 번호 수 `window`(기본 5). 주소로 가는 목록(PHP·그누보드)은 `href(page)` → 칸이 `<a class="c-page">`, 못 누르는 칸은 `<span class="c-page" aria-disabled="true">` |
| `PageHeader` · `Toolbar` | 목록 머리(제목 + 총 건수 + `actions`) · 도구 줄(`search` = SearchInput 속성, 버튼은 children 오른쪽) |
| `Dropdown` | `label` `variant` `items`(`label` `icon` `active` `danger` `divider` `onClick`) |
| `Breadcrumb` | `items`(`label` `href` `icon`) - 마지막이 지금 화면 |
| `Modal` | 필드 6개 이하 폼(480px). `open` `title` `onClose` `footer`. 가운데, 머리·아래 구분선 없음 |
| `Drawer` | 필드 7개 이상 폼(720px, 오른쪽). `open` `title` `onClose` `footer`, `destroyOnClose`(기본 켬 - 닫히면 내용 초기화) |
| `AdminLayout` | 관리자 틀. `sidebar` `navbar` `header` `footer`, 본문은 children, `collapsed` |
| `Sidebar` | `brand`(`name` `logo`) `user`(`name` `avatar`) `search`, `sections`(`title` `items`), `activeKey` `onSelect`. 항목은 `key` `label` `icon` `href` `badge` `children`. `href` 가 있으면 주소로 가는 `<a class="c-nav-item">`(모양은 버튼과 같음). 하위 항목이 지금 화면이면 부모가 펼쳐진다 |
| `Navbar` · `Footer` | 상단바 `left` `right`(`label` `icon` `badge` `onClick`) · 하단 `left` `right` |
| `ContentHeader` · `PageBox` | 본문 머리(제목 + 경로) · 일반 페이지 흰 상자(대시보드는 쓰지 않음) |
| `Avatar` | 둥근 사진 `size` sm 32·md 40 |

### 배치·글자

| 요소 | 무엇 |
|---|---|
| `Row` · `Stack` | 가로 줄 · 세로 묶음. `gap` 1~5, `align` `justify` `wrap` `grow` `pad` `mt` |
| `Grid` · `Col` | 격자 `cols` 1·2·3·4·6·12 · 12칸 격자 안 `span` 3·4·6·8·12 |
| `Text` | `size` h1~h6·base(16)·ui(14)·sm·xs, `tone` muted·heading·body·danger·success·primary, `weight`, `mono` `caps` `strike` |
| `Icon` | `name="fas fa-…"` |

간격 `gap`·`pad`·`mt` 는 Bootstrap 4 spacer 단계다: 1 = 4px · 2 = 8px · 3 = 16px · 4 = 24px · 5 = 48px.

## Ant Design 앱에 입힐 때

Company 를 실제로 쓰는 앱은 Ant Design 위에 이 모양을 덮어 쓰는 경우가 많다. 그때는 요소 대신 `ui.css` 의 값을 ConfigProvider 토큰·CSS 덮어쓰기로 옮기고, `../CHECKLIST.md` 로 하나씩 확인한다.

| 이 폴더 | Ant Design |
|---|---|
| `Button variant="default"` · `danger` · `link` | `Button` 기본 · `danger` · `type="link"` |
| `InspectionButton` | `Button className="insp-btn-pass"` (fail·pending) |
| `Tag` (tone 없음 = 회색) | `Tag` (color 없음) |
| `Table` · `Pagination` | `Table` · `Pagination` |
| `Descriptions` | `Descriptions column={2} bordered size="small"` |
| `FormField layout="inline"` + `FormGrid` | `Form.Item labelCol={{ flex: '120px' }} labelAlign="left"` + `Row/Col` |
| `Modal` · `Drawer` | `Modal width={480}` · `Drawer width={720} destroyOnClose` |

## 생성 파일

`node tools/build-meta.mjs` 가 아래 파일을 다시 만든다. 손으로 고치지 않는다.

- `company-ui.js` - 견본용 묶음(`company-ui.mjs` 에서). `company-ui.d.mts` - 타입 사본(`company-ui.d.ts` 에서)

- `../_ds_manifest.json` - 견본 카드 목록(각 견본의 `@dsCard` 주석). 사내 디자인 시스템 사이트가 읽는다
- `../_adherence.oxlintrc.json` - 요소 속성 검사 규칙(`company-ui.mjs` 의 `__props`). 없는 속성·값, `style`, 색 코드·px 직접 쓰기를 경고한다
