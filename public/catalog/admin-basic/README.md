# 사내 공통 관리자 디자인 시스템 (basic)

관리자 화면을 만드는 공통 요소·토큰 묶음이다. SnowUI 를 바탕으로 실제 운영 중인 관리자 화면에서 쓰며 다듬은 것을 원본으로 삼는다(2026-12).

## 원칙

- **스타일은 한 곳에만.** 값은 `components/tokens.css`, 요소 모양은 `components/ui.css`. 화면과 견본은 요소의 속성으로만 모양을 고르고 스타일을 다시 적지 않는다
- **컴포넌트 우선.** 맞는 요소·속성이 없으면 화면에서 해결하지 말고 원본(`src/components/admin/ui`)에 속성·요소를 더한다
- **앱 전용은 앱에서.** 이 묶음에는 특정 서비스의 데이터·색이 없다. 강조색은 토큰 두 개로 앱마다 바꾼다

## 구성

```text
colors_and_type.css     진입점 - 글꼴(Pretendard) + tokens.css + base.css + ui.css 를 한 번에
components/             생성됨(직접 고치지 않음) - 원본: 사내 관리자 프로젝트의 src/components/admin/ui
  README.md             요소·속성·토큰 쓰는 법 (표)
  tokens.css            토큰 - 색·글꼴·간격·둥글기·그림자·줄 높이·강조색
  ui.css                요소 모양 + 관리자 틀(셸·사이드 메뉴·상단바·표·페이지 넘김·열 필터)
  base.css              Tailwind 없는 곳의 브라우저 기본 모양 지우기
  *.tsx · *.ts          React 요소 원본 (controls·display·modal·box·props)
  basic-ui.js           견본·HTML 용 묶음 (window.BasicUI, React 전역 필요)
preview/                견본 카드 - 요소를 불러와 변형을 나열(스토리북 story 와 같은 모양)
fonts/                  Pretendard 9 굵기
SKILL.md                AI 가 이 묶음으로 화면을 만들 때 읽는 안내
```

## 쓰는 법

**React(Next.js) 앱** - React 19 이상. `components/` 의 `*.tsx`·`*.ts`·`*.css` 를 앱의 한 폴더(예: `src/components/admin/ui`)로 옮긴다.

```tsx
import "@/components/admin/ui/tokens.css";   // 1. 토큰
import "@/styles/app-tokens.css";           // 2. 앱 토큰 - 강조색 등 덮기
import "@/components/admin/ui/ui.css";       // 3. 요소 모양 (Tailwind 를 안 쓰면 base.css 를 tokens 다음에)

import { Button, Card, Row, Stack, Text, Muted } from "@/components/admin/ui";

<div className="admin-root">
  <Card>
    <Row justify="between" align="center">
      <Text size="h3">신청자</Text>
      <Button variant="primary" icon="plus">추가</Button>
    </Row>
    <Muted mt={4}>총 12명</Muted>
  </Card>
</div>
```

**HTML 견본·시안** - `colors_and_type.css` 와 React 18 UMD, `components/basic-ui.js` 를 불러오고 `window.BasicUI` 요소로 그린다. 예: `preview/_card.js`. (React 19 는 UMD 가 없어 견본만 18 을 쓴다. 모양은 같고, `ref` 를 넘기는 기능만 견본에서 빠진다)

**강조색 바꾸기** - 앱 토큰 파일에서 두 값만 덮는다(견본: `preview/accent-swap.html`).

```css
:root { --c-accent: #37AC96; --c-accent-bg: #EBF7F4; }
```

## 견본 카드

| 카드 | 내용 |
|---|---|
| `tokens.html` | 의미 색·중립·글꼴 단계·간격·둥글기·그림자 (값은 tokens.css 에서 읽음) |
| `accent-swap.html` | 강조색 기본(검정) ↔ 민트 |
| `theme-dark.html` | 다크 모드 - `data-theme="dark"` 하나로 색 토큰만 바뀜 |
| `components-buttons.html` | Button variant × size·상태, IconButton, Icon 크기, FileButton, Toggle |
| `components-items.html` | ItemButton card·menu, Chip, TextButton, Range, Input filled, 모양 없는 버튼(`Row as="button" bare`) |
| `components-forms.html` | Input size·state, Textarea, Select, Checkbox, Radio, SearchInput, Tabs |
| `components-badges.html` | Badge tone·size·pill, StatusDot, Field, Divider, SectionTitle |
| `components-feedback.html` | Callout, ProgressBar, EmptyState, 표 안내 줄 |
| `components-metric-cards.html` | MetricCard(누르는 필터), StatCard |
| `components-table.html` | CardHead + TableToolbar + 표 + 머리글 필터(ColumnFilter·CycleFilter·SortHeader) + Pagination·PerPageToggle (눌러 볼 수 있음) |
| `components-layout.html` | Row·Stack·Grid·Box·Text·Muted |
| `components-overlay.html` | Modal |
| `components-drawer.html` | Drawer (오른쪽 서랍) |
| `components-shell.html` | 관리자 틀 - 사이드 메뉴·상단바·본문 |

## 고치는 법

이 폴더를 직접 고치지 않는다. 원본 저장소에서 `src/components/admin/ui` 를 고친 뒤 생성 스크립트로 다시 만든다(앱 전용 이름이 섞이면 실패). 견본 카드(`preview/`)와 이 문서·`SKILL.md` 는 이 폴더가 원본이다.
