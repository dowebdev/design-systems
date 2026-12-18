# design-systems

우리기획 사내 디자인 시스템과 UI 패턴을 한곳에 모은 정적 사이트입니다.

| 주소 | 화면 |
|---|---|
| `/` | 홈. 디자인 시스템과 UI 패턴 두 영역을 소개하고 안내 |
| `/design-system/` | 디자인 시스템 목록. 탭은 유형(`category`: 관리자·웹사이트 …)이며 항목에서 자동으로 생김. 고른 유형은 `?type=` 에 남음 |
| `/design-system/<slug>/` | 디자인 시스템 상세 |
| `/compare/` | 같은 유형끼리 비교 (페이지는 있으나 메뉴에서 숨김) |
| `/ui-pattern/` | UI 패턴 사전 (아래 "UI 패턴" 참고) |
| `/ai/` | AI로 쓰기 — 직원용 MCP 등록·사용 안내, 고를 수 있는 스타일 목록 |

## 한눈에 보기

> 직원·관리자용 요약입니다. 개발 세부는 아래 각 절에 있습니다.

### 무엇이 있나

```mermaid
flowchart TB
    SRC["우리기획_문서<br>(디자인 시스템 원본, 여기서만 수정)"]
    SITE["design.doweb.kr<br>(눈으로 보는 참고용)"]
    MCP["MCP 창구<br>design.doweb.kr/mcp/"]
    AI["직원 PC 의 AI<br>Claude Code · Codex"]
    OUT["고객 작업물<br>(원본과 같은 디자인)"]

    SRC -->|자동 PR → 확인·merge → 배포| SITE
    SRC -->|자동 PR → 확인·merge → 배포| MCP
    MCP -->|요청하면 파일·규칙·견본 전달| AI
    AI -->|화면 제작·입히기| OUT
```

| 구성 | 하는 일 | 누가 보나 |
|---|---|---|
| **원본** (우리기획_문서 `docs/02-디자인시스템/`) | 디자인 시스템을 **여기서만** 고칩니다 | 디자인 시스템 관리자 |
| **사이트** (design.doweb.kr) | 모양·견본을 눈으로 확인하는 참고용 | 모든 직원 |
| **MCP** (design.doweb.kr/mcp/) | AI 가 디자인 파일을 원본 그대로 받아 가는 창구 (로그인 없음, 읽기 전용) | 직원의 AI |

### 직원 사용법 (3단계)

**① 처음 한 번 — 내 PC 에 등록** (사이트 상단 메뉴 [AI로 쓰기](https://design.doweb.kr/ai/) 에 복사 버튼이 있습니다)

```sh
# Claude Code
claude mcp add --transport http woori-design https://design.doweb.kr/mcp/
# Codex
codex mcp add woori-design --url https://design.doweb.kr/mcp/
```

**② 작업할 때 — AI 에게 이렇게 말하기**

> 우리기획 디자인 시스템으로 이 화면 만들어 줘

스타일 이름은 말하지 않아도 됩니다. AI 가 고를 수 있는 스타일 목록을 보여 주면 그때 고릅니다(스타일 이름을 넣어 말하면 고르는 단계 없이 그 스타일로 진행합니다). 사이트의 [AI로 쓰기](https://design.doweb.kr/ai/) 페이지에 같은 안내와 복사 버튼이 있습니다.

**③ AI 가 알아서 하는 일**

```mermaid
sequenceDiagram
    actor 직원
    participant AI as AI (Claude Code·Codex)
    participant MCP as MCP (design.doweb.kr)
    직원->>AI: "우리기획 디자인 시스템으로 만들어 줘"
    AI->>MCP: 디자인 시스템 목록
    AI->>직원: 스타일 목록 → 어느 스타일? 새 화면/기존 화면? 테마는?
    직원->>AI: 답변
    AI->>MCP: 넣을 파일 주소·체크섬, 규칙, 견본 HTML
    AI->>AI: 파일을 그대로 받아 체크섬 확인 → 견본 클래스로 화면 작성
    MCP-->>AI: 기준 캡처
    AI->>AI: 내 결과를 같은 크기로 찍어 비교, 다르면 수정
    AI->>직원: 결과 보고
```

| 디자인 시스템 | 사이트에서 보기 | AI(MCP)로 적용 |
|---|:---:|:---:|
| 관리자 디자인 Basic | 가능 | 가능 |
| 관리자 디자인 Company | 가능 | 준비 중 |

직원 PC 는 따로 업데이트할 것이 없습니다. 원본이 바뀌어 배포되면 다음 작업부터 새 디자인이 적용됩니다.

### 디자인 시스템을 고치거나 새로 만들 때

```mermaid
flowchart TD
    A["우리기획_문서에서 수정<br>(새 디자인 시스템은 폴더 + site.json)"] --> B["main 에 반영"]
    B -->|자동 알림| C["사이트 저장소 Actions<br>가져오기 → 고객 이름 검사 → MCP 패키지"]
    C -->|검사에 걸림| X["멈춤<br>원본을 고치거나 규칙 추가"]
    C -->|통과| D["확인용 PR 자동 생성"]
    D --> E["사람이 확인 후 merge"]
    E --> F["운영 서버 배포 (수동)"]
    F --> G["사이트·MCP 에 반영<br>직원 AI 는 다음 작업부터 새 디자인"]

    classDef auto fill:#eef6ff,stroke:#4a90d9;
    classDef human fill:#fff6e5,stroke:#e0a100;
    classDef stop fill:#ffecec,stroke:#d9534f;
    class C,D auto;
    class A,B,E,F human;
    class X stop;
```

<sub>파란 칸은 자동, 노란 칸은 사람이 하는 일입니다.</sub>

| 하고 싶은 것 | 할 일 | 자세히 |
|---|---|---|
| 기존 디자인 시스템 수정 | 우리기획_문서에서 고치고 main 에 반영 | [원본 가져오기](#디자인-시스템-원본-가져오기) |
| 새 디자인 시스템 추가 | 우리기획_문서에 폴더 + `site.json` | [새 디자인 시스템 추가](#새-디자인-시스템-추가) |
| AI(MCP)로도 쓰게 하기 | `site.json` 에 `package`(넣을 파일·규칙·질문) | [MCP 에 올리기](#디자인-시스템을-mcp-에-올리기) |
| 바로 다시 가져오기 | GitHub → Actions → "디자인 시스템 원본 가져오기" → Run workflow | [가져오기 명령과 자동 실행](#가져오기-명령과-자동-실행) |

### 운영 서버 배포 (수동)

자동 PR 을 merge 해도 **배포 전에는 사이트·MCP 가 바뀌지 않습니다.** 배포는 담당자가 합니다(서버 접속 정보는 저장소에 두지 않음).

1. `npm run build` (Node 22) → `dist/`
2. 서버의 지금 상태를 백업
3. 바뀐 파일만 업로드 (서버에만 있는 `.htaccess` 는 지우지 않음)
4. 확인: 사이트 화면, `https://design.doweb.kr/mcp/` 응답, 바뀐 디자인 시스템의 MCP 패키지 버전

### 꼭 기억할 것

| 언제 | 할 일 |
|---|---|
| 고객 작업에서 다듬은 내용을 원본에 올릴 때 | 그 고객 이름을 비공개 검사 규칙(`DS_PUBLISH_RULES` Secret, 로컬 `.ds-publish-rules.json`)에 추가 — 사이트·MCP 는 로그인 없이 열립니다 |
| 원본에 PDF·워드 같은 파일을 넣을 때 | 내용을 검사할 수 없어 자동 가져오기가 멈춥니다. 글꼴·이미지만 허용 |
| 원본에서 디자인 시스템을 지울 때 | 사이트에서는 자동으로 지우지 않습니다. 따로 PR 로 정리 |
| **2027-12-17 전** | 토큰 2개 갱신: 이 저장소 `DOCS_TOKEN`(원본 읽기), 우리기획_문서 `DS_NOTIFY_TOKEN`(알림) — [준비 절차](#자동-가져오기-준비-저장소-관리자-한-번) |

## 실행

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성. 항목 규칙에 어긋나면 여기서 실패합니다
```

## 항목 추가하기

항목 하나는 폴더 하나입니다. `public/catalog/<slug>/` 폴더를 만들고 아래 파일을 넣으면 페이지가 생깁니다. 다른 코드는 고치지 않습니다.

> **디자인 시스템은 여기서 만들지 않습니다.** 우리기획_문서에 폴더와 `site.json` 을 두면 자동으로 이 폴더가 만들어집니다 (아래 "디자인 시스템 원본 가져오기"). 이 절은 그렇게 만들어지는 파일의 규칙이자, SDK 처럼 원본이 따로 없는 항목을 손으로 넣을 때의 안내입니다.

| 파일 | 필수 | 무엇이 되나 |
|---|---|---|
| `entry.json` | 필수 | 카드, 검색, 비교표, 메뉴에 쓰이는 메타 정보 |
| `README.md` | 필수 | `개요` 페이지 본문 |
| `_ds_manifest.json` | 선택 | `cards` → 미리보기 페이지, `tokens` → `토큰` 페이지, `themes` → 미리보기 테마 전환 |
| 그 밖의 `.md` | 선택 | `entry.json` 의 `docs` 에 적은 것만 문서 페이지가 됨 |

폴더 이름(`<slug>`)이 주소가 됩니다: `/<kind>/<slug>/`. 영문 소문자, 숫자, 하이픈만 씁니다.

규칙에 어긋나면(필수 파일 누락, 없는 종류, 주소 겹침 등) `npm run build` 가 어느 항목의 무엇이 문제인지 알려 주며 실패합니다.

### entry.json

```json
{
  "name": "관리자 디자인 Basic",
  "kind": "design-system",
  "category": "관리자",
  "summary": "한두 문장 소개. 카드와 비교표의 '언제 쓰나'에 나옵니다.",
  "facts": { "원본": "SnowUI", "폰트": "Pretendard" },
  "tags": ["대시보드", "SaaS"],
  "cover": "ui_kits/dashboard/index.html",
  "docs": [{ "file": "SKILL.md", "label": "AI 지침", "group": "문서" }]
}
```

| 키 | 필수 | 설명 |
|---|---|---|
| `name` | 필수 | 화면에 보이는 이름 |
| `kind` | 필수 | 종류. `src/catalog.config.ts` 의 `KINDS` 키 중 하나 (`design-system`, `sdk`) |
| `category` | 필수 | 종류 안의 유형(예: 관리자, 웹사이트). 자유 문자열이며 같은 값끼리 묶이고, 목록 페이지의 탭과 비교표가 만들어짐 |
| `summary` | 필수 | 한두 문장 소개 |
| `facts` | 선택 | 이름-값 쌍. 개요 상단과 비교표에 나옴. 같은 분류끼리 같은 이름을 쓰면 비교가 맞춰짐 |
| `tags` | 선택 | 검색과 카드에 쓰이는 태그 |
| `cover` | 선택 | 카드 표지. 폴더 안의 이미지(16:10 권장) 또는 `.html`(실제 화면을 축소해 보여 줌, 무거운 화면이면 이미지를 권장). 없으면 토큰 색 띠, 그것도 없으면 종류 이름 |
| `docs` | 선택 | 문서 페이지 목록. `file` 은 폴더 안의 `.md`(`README.md` 제외), `label` 은 메뉴 이름, `group` 은 메뉴 묶음(기본 `문서`) |

### Markdown 작성

- 맨 앞의 `# 제목` 은 화면에 나오지 않습니다. 페이지 제목은 `entry.json` 의 `name`(개요)과 `docs[].label` 이 됩니다.
- `##` 제목이 우측 목차가 됩니다.
- 상대 링크(`[API](docs/api.md)`)는 항목 폴더의 원본 파일로 연결됩니다.

### _ds_manifest.json

| 키 | 설명 |
|---|---|
| `cards[]` | `path`(폴더 안의 HTML), `group`, `name` 필수. `subtitle`, `viewport`(`"720x220"` 꼴) 선택. 폭이 1200 이상이면 화면 전체 예제로 보고 축소해서 보여 줌 |
| `tokens[]` | `name`, `value`, `kind`(`color`·`font`·`spacing`·`radius`·`shadow`·그 밖) |
| `themes[]` | `label`, `selector`. `selector` 는 `[data-theme="dark"]` 꼴이어야 하며, 미리보기 문서의 `<html>` 에 그 속성을 붙여 전환함 |

### 종류별 예

디자인 시스템은 `_ds_manifest.json` 과 `preview/*.html` 이 중심입니다.

SDK처럼 미리보기가 없는 항목은 문서만으로 구성합니다.

```
public/catalog/pay-sdk/
  entry.json     kind: "sdk", docs: 설치·API·변경 이력
  README.md
  docs/install.md
  docs/api.md
```

```json
"docs": [
  { "file": "docs/install.md", "label": "설치", "group": "시작하기" },
  { "file": "docs/api.md", "label": "API", "group": "레퍼런스" }
]
```

### 메뉴 묶음

좌측 메뉴는 `시작하기 → 파운데이션 → 컴포넌트 → 화면 예제 → 레퍼런스 → 문서` 순서로 묶입니다. `docs[].group` 에 이 이름을 쓰면 해당 묶음에 들어가고, 새 이름을 쓰면 맨 뒤에 새 묶음이 생깁니다.

manifest 카드의 `group` 은 `src/catalog.config.ts` 의 `GALLERY_GROUPS` 에 따라 메뉴에 배치됩니다. 목록에 없는 group 은 이름 그대로 `화면 예제`에 들어갑니다.

### 새 종류 추가

`src/catalog.config.ts` 의 `KINDS` 에 한 줄을 추가하면 목록 페이지(`/<kind>/`)와 주소가 생깁니다. 목록 제목 아래 설명은 `KIND_LEADS` 에 적습니다. 상단 메뉴에 넣으려면 `src/components/SiteHeader.astro` 의 `nav` 에 더합니다. 키는 주소의 첫 마디가 되므로 `catalog`, `compare`, `404`, `_astro` 는 쓸 수 없습니다.

## AI 로 디자인 시스템 쓰기 (MCP)

직원이 Claude Code·Codex 로 작업할 때 디자인 시스템을 원본 그대로 불러 쓰도록 읽기 전용 MCP 를 둡니다.

- 등록(한 번): `claude mcp add --transport http woori-design https://design.doweb.kr/mcp/` · `codex mcp add woori-design --url https://design.doweb.kr/mcp/`
- 작업할 때: "우리기획 디자인 시스템으로 이 화면 만들어 줘" → AI 가 스타일 목록을 보여 주고 고르게 한 뒤(이름을 넣어 말하면 그 스타일로 바로 진행) 필요한 것을 묻고, 파일을 받아 체크섬 확인 → 견본 HTML 의 클래스로 화면을 만들거나 기존 화면에 입힘 → 기준 캡처와 비교
- 창구: `public/mcp/index.php` (PHP 5.6 호환, 무상태 Streamable HTTP). 도구 `list_design_systems` · `get_design_system` · `get_install` · `get_component` · `get_reference`, 프롬프트 `apply_design`
- 자료: `public/ds/` (`index.json`, `<slug>/manifest.json`, `components/*.html` 견본 HTML, `reference/*.png` 기준 캡처). MCP 는 이 정적 파일만 읽습니다

### 디자인 시스템을 MCP 에 올리기

1. 원본 `site.json` 의 `package` 에 적습니다(가져오면 `public/catalog/<slug>/ds-package.json` 이 됨) — 넣을 파일(`install.css`·`install.react`), 규칙(`rules`), 물어볼 질문(`questions`), 강조색 바꾸는 법, 아이콘. 예: `admin-basic`(강조색·다크 모드 있음), `admin-company`(없음 — `themes` 는 light 하나, `accent.how` 에 "바꾸지 않는다" 안내). 토큰 CSS 가 `components/tokens.css` 가 아니면 `tokensCss` 에 경로를 적습니다
2. `npm run ds:package -- <slug>` — 견본 카드(`_ds_manifest.json` 의 cards, `preview/` 밖 견본도 됨: `ui_kits/adminlte/index.html` → 요소 id `adminlte`)를 브라우저로 그려 실제 HTML·기준 캡처를 뽑고, 파일 sha256 과 버전을 담은 `public/ds/<slug>/` 를 만듭니다 (Playwright·인터넷 필요). 생성물은 커밋합니다
3. 디자인 시스템 파일이나 견본이 바뀌면 2를 다시 실행하고 배포합니다(아래 "원본 가져오기" 가 자동으로 함께 합니다). 패키지가 있으면 상세 페이지에 "AI 사용 가능" 표시가 붙고 [AI로 쓰기](/ai/) 의 스타일 목록에 나옵니다

## 디자인 시스템 원본 가져오기

디자인 시스템의 원본은 **우리기획_문서**(`dowebdev/woori-internal-docs` 의 `docs/02-디자인시스템/`)입니다. 수정은 거기서만 하고, 이 사이트의 `public/catalog/<slug>/` 는 가져온 결과입니다(직접 고치지 않음). PC 의 Claude Code 스킬은 MCP 를 가리키므로 따로 맞출 것이 없습니다.

```
우리기획_문서 수정 → (자동) 가져오기 · 공개 전 검사 · MCP 패키지 재생성 → PR → 확인 후 merge · 배포
```

### 새 디자인 시스템 추가

우리기획_문서의 `docs/02-디자인시스템/` 에 폴더를 만들고 디자인 시스템 파일과 함께 `site.json` 을 넣습니다. 그게 전부입니다. 원본에 올리면 알림 → 가져오기 → PR 이 자동으로 이어지고, merge·배포하면 사이트(와 `package` 가 있으면 MCP)에 나타납니다.

```json
{
  "slug": "web-basic",
  "entry": {
    "name": "웹사이트 디자인 Basic",
    "kind": "design-system",
    "category": "웹사이트",
    "summary": "한두 문장 소개",
    "facts": { "폰트": "Pretendard" },
    "tags": ["반응형"],
    "cover": "preview/hero.html",
    "docs": [{ "file": "SKILL.md", "label": "AI 지침" }]
  },
  "package": { "…": "MCP 로 쓰게 할 때만. 형식은 admin-basic 원본 site.json 의 package 참고" }
}
```

| 키 | 필수 | 설명 |
|---|---|---|
| `slug` | 필수 | 사이트 주소 이름(`/design-system/<slug>/`). 영문 소문자·숫자·하이픈, 다른 디자인 시스템과 겹치면 안 됨 |
| `entry` | 필수 | 위 "entry.json" 표와 같은 내용. 가져오면 `entry.json` 이 됨 |
| `package` | 선택 | 위 "디자인 시스템을 MCP 에 올리기" 의 내용. 가져오면 `ds-package.json` 이 되고 MCP 패키지를 만듦 |

- 견본 카드 목록은 원본 폴더의 `_ds_manifest.json`(위 표 형식)입니다. 목록에 없는 `preview/*.html` 은 가져올 때 알려 줍니다
- 폴더 이름이 `_` 로 시작하면 무시합니다(견본·보관용). 원본에 `entry.json`·`ds-package.json` 을 직접 두면 멈춥니다(`site.json` 에 쓰기)
- 원본에서 폴더나 `site.json` 이 사라지면 알리기만 하고 사이트에서 지우지 않습니다. 지우려면 따로 PR 로 정리합니다. 사라진 것만으로는 정기 확인이 돌지 않으니, 지운 뒤에는 Actions 손 실행 기록이나 다음 PR 요약의 알림을 확인합니다

### 가져오기 명령과 자동 실행

- 손으로: `npm run sync:ds` (전부) 또는 `npm run sync:ds -- admin-basic`. `--check` 는 검사만, `--source <폴더>` 는 받아 둔 원본 사용. 원본이 비공개라 `gh auth login` 또는 `DOCS_TOKEN` 이 필요합니다
- 자동: `.github/workflows/sync-ds.yml` — 원본 저장소의 알림(`repository_dispatch` `ds-source-updated`, 원본의 `.github/workflows/notify-design-systems.yml` 이 디자인시스템 폴더가 바뀔 때 보냄), Actions 탭의 Run workflow 버튼, 평일 09:00 확인(놓친 알림 대비, 원본 폴더가 바뀐 경우만 진행). 바뀐 것이 있으면 `sync/ds-<원본커밋>` 브랜치로 PR 을 만듭니다
- 설정: `scripts/ds-sync.config.json` — 원본 저장소·폴더, 가져오지 않을 것(`uploads` 등), 공개 가능한 일반 규칙. 디자인 시스템 목록은 원본의 `site.json` 에서 찾으므로 여기 적지 않습니다
- 사이트 쪽 파일은 모두 원본에서 만들어집니다. 사이트에서만 만드는 것은 기록 `_ds_source.json` 하나입니다
- 어느 원본 커밋에서 왔는지: `public/catalog/<slug>/_ds_source.json`, MCP 패키지 `manifest.json` 의 `source` (사이트로 공개되므로 커밋만 적고 원본 저장소 이름·폴더 경로는 적지 않음)

### 공개 전 검사

사이트와 MCP 는 로그인 없이 열리므로, 가져올 때 고객 이름·고객 저장소·사내 경로·이슈 번호를 지우고(`replace`) 남은 것이 있으면 멈춥니다(`forbid`). 모든 파일 이름과 글 파일 내용을 검사합니다. 글꼴·이미지(`binaryExtensions`)만 내용을 보지 않고, 그 밖의 파일은 올바른 UTF-8 글이어야 합니다 — UTF-16 등 다른 인코딩이나 알 수 없는 바이너리는 검사할 수 없어 멈춥니다. 손질(`replace`)은 `textExtensions` 파일에만 하고, 목록 밖 글 파일은 검사만 합니다(지울 내용이 있으면 멈춤). 멈추면 사이트 파일은 그대로이고 `파일 줄 [규칙]` 만 알려 줍니다(실행 기록에 걸린 내용은 찍지 않고, Actions 에서는 이름이 걸린 파일의 경로도 가림).

- 공개해도 되는 일반 규칙: `scripts/ds-sync.config.json` 의 `replace`·`forbid`
- 고객 이름이 든 비공개 규칙: 같은 형식의 JSON(`{"replace":[{"id","find","replace"}],"forbid":[{"id","find"}]}`, `find` 는 정규식). 고객 이름 `forbid` 가 1개 이상 없으면(빈 JSON·키 오타 포함) 멈춥니다. 찾는 순서 `--rules <파일>` → 환경변수 `DS_PUBLISH_RULES` → 원본 저장소의 `docs/02-디자인시스템/_publish-rules.json` → 이 저장소 루트의 `.ds-publish-rules.json`(커밋 금지, gitignore). 하나도 없으면 멈춥니다
- 새 고객 작업에서 다듬은 내용을 원본에 올렸다면, 그 고객 이름을 비공개 규칙의 `forbid` 에 더합니다

### 자동 가져오기 준비 (저장소 관리자, 한 번)

1. 우리기획_문서 읽기 토큰: GitHub → Settings → Developer settings → Fine-grained tokens → Repository access 에 `woori-internal-docs` 만, Permissions 의 Contents: Read-only
2. 이 저장소 Settings → Secrets and variables → Actions 에 `DOCS_TOKEN`(1의 토큰), `DS_PUBLISH_RULES`(비공개 규칙 JSON 내용) 등록
3. 이 저장소 Settings → Actions → General → Workflow permissions 에서 "Allow GitHub Actions to create and approve pull requests" 켜기
4. 원본 알림 토큰: Fine-grained token, Repository access 에 `design-systems` 만, Permissions 의 Contents: Read and write → 우리기획_문서 Settings → Secrets → Actions 에 `DS_NOTIFY_TOKEN`
5. Actions 탭 → "디자인 시스템 원본 가져오기" → Run workflow 로 한 번 시험

## UI 패턴 (`/ui-pattern/`)

[UI Pattern Atlas](https://github.com/ydj515/ui-pattern-atlas)(MIT)를 참고용으로 옮겨 온 영역입니다. 우리 디자인 시스템과는 별개이며, 원본 모양(Tailwind 기본 팔레트)을 그대로 씁니다. 영어판만 빼고 패턴·개념 상세, 헷갈리는 UI 비교, 전체 주제, 흐름 가이드가 모두 들어 있습니다.

- 원본 코드는 `src/vendor/ui-pattern-atlas/` 에 그대로 두고 고치지 않습니다. 원본 커밋과 라이선스는 그 폴더의 `UPSTREAM.md`, `LICENSE` 에 있습니다.
- 원본을 최신으로 다시 가져오기: `npm run sync:atlas` (특정 버전은 `npm run sync:atlas -- --ref <태그|브랜치>`). 가져온 뒤 `npm run build` 로 확인합니다.
- 사이트에 붙이는 코드는 `src/ui-pattern/` 에 있습니다. `AtlasApp.tsx`(원본 앱을 `/ui-pattern` 아래에서 실행), `AtlasLayout.tsx`(원본 헤더를 빼고 출처를 표기), `AtlasCatalogPage.tsx`(원본 목록 화면에서 위쪽을 공용 `PageHero` 로 바꾼 것. 원본을 다시 가져온 뒤 원본 `CatalogPage` 가 바뀌었으면 함께 반영), `atlas-overrides.css`(너비 등 덮어쓰기), `paths.ts`(만들 페이지와 제목·설명).
- 목록 페이지 위쪽(제목·설명·검색)은 `src/components/page-hero/` 의 `PageHero`·`HeroSearch` 를 디자인 시스템과 UI 패턴이 함께 씁니다. 사이트 너비는 `src/styles/tokens.css` 의 `--site-width` 하나입니다.
- 상단 헤더는 `src/components/SiteHeader.astro` 하나를 홈·디자인 시스템·비교와 UI 패턴 영역이 함께 씁니다. 라이트·다크 선택도 함께 기억됩니다.
- `src/pages/ui-pattern/[...path].astro` 가 주소마다 HTML 을 만들어 정적 호스팅에서 새로고침해도 열립니다. 주소 목록·페이지 제목·설명은 `paths.ts` 가 원본 데이터(패턴, 비교, 흐름 가이드 목록)에서 만들므로 원본이 늘어도 따로 고칠 것이 없습니다. JavaScript 없이도 읽히는 요약이 함께 들어가 검색엔진에 잡힙니다.
- Tailwind CSS 는 이 영역 페이지에만 실립니다.

## 구조

```
public/catalog/<slug>/     항목 폴더 (그대로 정적 파일로도 제공됨)
src/catalog.config.ts      종류, 메뉴 묶음, 이름표
src/content.config.ts      entry.json · _ds_manifest.json 규칙 (zod)
src/lib/catalog.ts         항목 폴더 → 페이지 목록
src/components/            목록, 카드, 미리보기
src/pages/                 /, /<kind>/, /<kind>/<slug>/..., /compare/, /ui-pattern/...
src/ui-pattern/            UI 패턴 영역 연결 코드
src/vendor/ui-pattern-atlas/  UI Pattern Atlas 원본 (npm run sync:atlas 로 갱신)
scripts/                   원본 가져오기(sync:ds, sync:atlas) · MCP 패키지 생성 스크립트
.github/workflows/         디자인 시스템 원본 자동 가져오기
public/ds/                 MCP 패키지 (npm run ds:package 로 생성)
public/mcp/                MCP 창구 (PHP)
```
