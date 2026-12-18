/* 관리자 디자인(Company) — React 요소
 * 이 파일이 원본이다(빌드 없음). 모양은 ui.css, 값은 ../colors_and_type.css.
 * - 브라우저(견본·시안): React 18 UMD 다음에 <script src="company-ui.js"> → window.CompanyUI
 * - 앱(Vite·Next 등): import { Button } from "<이 폴더>/company-ui.js"  (타입은 company-ui.d.ts)
 * 요소는 style 을 받지 않는다. 모양은 속성으로 고르고, 속성 목록은 맨 아래 PROPS 에 있다.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("react"));
  else root.CompanyUI = factory(root.React);
})(typeof self !== "undefined" ? self : this, function (React) {
  "use strict";
  var h = React.createElement;
  var Fragment = React.Fragment;

  /** 클래스 이어 붙이기 - 빈 값은 건너뛴다 */
  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }
  /** 정해 둔 값만 통과 - 아니면 기본값 */
  function pick(value, allowed, fallback) {
    return allowed.indexOf(value) >= 0 ? value : fallback;
  }
  var TONES = ["primary", "secondary", "success", "info", "warning", "danger", "light", "dark", "purple", "default"];
  function tone(value, fallback) { return "c-tone-" + pick(value, TONES, fallback); }
  var GAPS = [1, 2, 3, 4, 5];
  function gap(value) { return value === undefined ? null : "c-gap-" + pick(value, GAPS, 2); }

  /** Font Awesome 아이콘. name 은 "fas fa-plus" 처럼 클래스 전체 */
  function Icon(p) {
    return p.name ? h("i", { className: cx(p.name, p.gap && "c-icon-gap"), "aria-hidden": "true" }) : null;
  }

  // ─── 배치·글자 ─────────────────────────────────────

  function flow(base, p) {
    return cx(base, gap(p.gap), p.align && "c-align-" + p.align, p.justify && "c-justify-" + p.justify,
      p.wrap && "c-wrap", p.grow && "c-grow", p.pad && "c-pad-" + p.pad, p.mt && "c-mt-" + p.mt, p.span === "all" && "c-span-all");
  }
  /** 가로 줄 */
  function Row(p) { return h(p.as || "div", { className: flow("c-row", p) }, p.children); }
  /** 세로 묶음 */
  function Stack(p) { return h(p.as || "div", { className: flow("c-stack", p) }, p.children); }
  /** 격자. cols 1·2·3·4·6·12 */
  function Grid(p) { return h(p.as || "div", { className: cx(flow("c-grid", p), "c-cols-" + pick(p.cols, [1, 2, 3, 4, 6, 12], 2)) }, p.children); }
  /** 12칸 격자 안에서 차지할 칸 수 (3·4·6·8·12) */
  function Col(p) { return h("div", { className: cx("c-col-" + pick(p.span, [3, 4, 6, 8, 12], 12), p.mt && "c-mt-" + p.mt) }, p.children); }
  /** 글자. size h1~h6·base·ui·sm·xs, tone muted·heading·body·danger·success·primary, weight light·regular·semibold·bold */
  function Text(p) {
    var size = pick(p.size, ["h1", "h2", "h3", "h4", "h5", "h6", "base", "ui", "sm", "xs"], null);
    var tag = p.as || (size && size.charAt(0) === "h" ? size : "span");
    return h(tag, {
      className: cx("c-text", size && "c-text-" + size, p.tone && "c-text-" + p.tone, p.weight && "c-text-" + p.weight,
        p.mono && "c-text-mono", p.caps && "c-text-caps", p.strike && "c-text-strike"),
    }, p.children);
  }

  // ─── 버튼 ─────────────────────────────────────────

  /** 버튼. variant 는 색 8개 + default(흰 바탕) + link(글자만) */
  function Button(p) {
    var variant = pick(p.variant, TONES.slice(0, 8).concat(["default", "link"]), "primary");
    var special = variant === "default" || variant === "link";
    return h("button", {
      type: p.type || "button", onClick: p.onClick, disabled: p.disabled, title: p.title, "aria-label": p.ariaLabel,
      className: cx("c-btn", special ? "c-tone-primary c-btn--" + variant : tone(variant), p.outline && !special && "c-btn--outline",
        p.size && "c-btn--" + pick(p.size, ["lg", "sm", "xs"], ""), p.block && "c-btn--block"),
    }, h(Icon, { name: p.icon }), p.children);
  }
  /** 검사 상태 버튼. status pass(합격)·fail(불합격)·pending(대기), selected 면 채워진 모양 */
  function InspectionButton(p) {
    var status = pick(p.status, ["pass", "fail", "pending"], "pending");
    return h("button", {
      type: "button", onClick: p.onClick, disabled: p.disabled, "aria-pressed": !!p.selected,
      className: cx("c-btn c-insp", "c-insp--" + status, p.selected && "c-insp--selected", p.size && "c-btn--" + pick(p.size, ["sm", "xs"], "")),
    }, p.children || { pass: "합격", fail: "불합격", pending: "대기" }[status]);
  }

  // ─── 표시 ─────────────────────────────────────────

  /** 배지 (숫자·짧은 표시). tone, pill, soft */
  function Badge(p) {
    return h("span", { className: cx("c-badge", tone(p.tone, "secondary"), p.pill && "c-badge--pill", p.soft && "c-badge--soft") }, p.children);
  }
  /** 태그 (상태 이름표). tone 없으면 회색(default). soft 는 연한 바탕 */
  function Tag(p) {
    return h("span", { className: cx("c-tag", tone(p.tone, "default"), p.soft && "c-tag--soft") }, h(Icon, { name: p.icon }), p.children);
  }
  /** 알림 상자. tone success·info·warning·danger, title 은 앞의 굵은 글자 */
  function Alert(p) {
    return h("div", { role: "alert", className: cx("c-alert", "c-alert--" + pick(p.tone, ["success", "info", "warning", "danger"], "info")) },
      p.title && h("strong", { className: "c-alert__title" }, p.title), p.children);
  }
  /** 카드. accent(위 3px 색 막대), tools(접기·닫기 버튼), variant section(그림자 없는 연한 바탕), flush(본문 여백 0) */
  function Card(p) {
    var hasHead = p.title || p.icon || p.tools || p.extra;
    var tools = p.tools && h("div", { className: "c-card__tools" },
      h("button", { type: "button", className: "c-card__tool", onClick: p.onCollapse, "aria-label": "접기" }, h(Icon, { name: "fas fa-minus" })),
      h("button", { type: "button", className: "c-card__tool", onClick: p.onClose, "aria-label": "닫기" }, h(Icon, { name: "fas fa-times" })));
    return h("section", { className: cx("c-card", p.accent && "c-card--accent " + tone(p.accent), p.variant === "section" && "c-card--section") },
      hasHead && h("div", { className: "c-card__header" },
        h("h3", { className: "c-card__title" }, h(Icon, { name: p.icon }), p.title),
        p.extra || tools),
      h("div", { className: cx("c-card__body", p.flush && "c-card__body--flush") }, p.children),
      p.footer && h("div", { className: "c-card__footer" }, p.footer));
  }
  /** KPI 타일. value·suffix(작은 위첨자)·label·icon, more 는 아래 링크 글자(없으면 줄 없음) */
  function SmallBox(p) {
    return h("div", { className: cx("c-small-box", tone(p.tone, "info")) },
      h("div", { className: "c-small-box__inner" },
        h("p", { className: "c-small-box__value" }, p.value, p.suffix && h("sup", null, p.suffix)),
        h("p", { className: "c-small-box__label" }, p.label)),
      p.icon && h("div", { className: "c-small-box__icon" }, h(Icon, { name: p.icon })),
      p.more && h("a", { className: "c-small-box__footer", href: p.href, onClick: p.onMore }, p.more, " ", h(Icon, { name: "fas fa-arrow-circle-right" })));
  }
  /** 정보 상자. 아이콘(색 바탕) + 이름 + 숫자 */
  function InfoBox(p) {
    return h("div", { className: "c-info-box" },
      h("span", { className: cx("c-info-box__icon", tone(p.tone, "info")) }, h(Icon, { name: p.icon })),
      h("div", { className: "c-info-box__content" },
        h("span", { className: "c-info-box__label" }, p.label),
        h("span", { className: "c-info-box__value" }, p.value)));
  }
  /** 진행 막대. value 0~100, tone, size sm. 값은 CSS 변수 --value 로만 넘긴다 */
  function Progress(p) {
    var v = Math.max(0, Math.min(100, Number(p.value) || 0));
    return h("div", { className: cx("c-progress", p.size === "sm" && "c-progress--sm"), role: "progressbar", "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": p.label },
      h("div", { className: cx("c-progress__bar", tone(p.tone, "primary")), style: { "--value": v } }));
  }
  /** 불러오는 중 자리. shape line·title·circle·button, width 90·75·60·40 (%) */
  function Skeleton(p) {
    return h("div", { "aria-hidden": "true", className: cx("c-skeleton", "c-skeleton--" + pick(p.shape, ["line", "title", "circle", "button"], "line"), p.width && "c-skeleton--w-" + pick(p.width, [90, 75, 60, 40], 90)) });
  }
  /** 빈 화면 안내. icon, message, action(버튼 등) */
  function EmptyState(p) {
    return h("div", { className: "c-empty" },
      h("div", { className: "c-empty__icon" }, h(Icon, { name: p.icon || "fas fa-inbox" })),
      h("div", { className: "c-empty__message" }, p.message || "표시할 데이터가 없습니다"),
      p.action);
  }
  /** 풍선 도움말. text, placement top·bottom, open(항상 보이기 - 견본용) */
  function Tooltip(p) {
    var place = pick(p.placement, ["top", "bottom"], "top");
    return h("span", { className: cx("c-tooltip", p.open && "c-tooltip--open") },
      p.children, h("span", { role: "tooltip", className: cx("c-tooltip__tip", "c-tooltip__tip--" + place) }, p.text));
  }

  // ─── 입력 ─────────────────────────────────────────

  function inputProps(p, base) {
    return {
      className: cx(base, p.invalid && base + "--invalid"), id: p.id, name: p.name, value: p.value, defaultValue: p.defaultValue,
      placeholder: p.placeholder, readOnly: p.readOnly, disabled: p.disabled, onChange: p.onChange, onKeyDown: p.onKeyDown, "aria-invalid": p.invalid || undefined,
    };
  }
  /** 한 줄 입력 */
  function Input(p) { var a = inputProps(p, "c-input"); a.type = p.type || "text"; return h("input", a); }
  /** 여러 줄 입력. rows */
  function Textarea(p) { var a = inputProps(p, "c-textarea"); a.rows = p.rows || 3; return h("textarea", a); }
  /** 고르기. options 는 글자 배열 또는 { value, label } 배열 */
  function Select(p) {
    return h("select", inputProps(p, "c-select"), (p.options || []).map(function (o) {
      var v = typeof o === "object" ? o.value : o;
      return h("option", { key: v, value: v }, typeof o === "object" ? o.label : o);
    }));
  }
  function choice(type, p) {
    return h("label", { className: "c-check" },
      h("input", { type: type, name: p.name, value: p.value, checked: p.checked, defaultChecked: p.defaultChecked, disabled: p.disabled, onChange: p.onChange }),
      p.children);
  }
  /** 체크 상자 - 글자는 children */
  function Checkbox(p) { return choice("checkbox", p); }
  /** 하나 고르기 - 글자는 children */
  function Radio(p) { return choice("radio", p); }
  /** 켜고 끄기. checked, disabled, onChange(next), label */
  function Toggle(p) {
    return h("label", { className: "c-toggle" },
      h("button", { type: "button", role: "switch", className: "c-toggle__track", "aria-checked": !!p.checked, disabled: p.disabled,
        onClick: function () { if (p.onChange) p.onChange(!p.checked); } }),
      p.label && h("span", null, p.label));
  }
  /** 검색칸 (돋보기 아이콘 + 입력) */
  function SearchInput(p) {
    return h("div", { className: "c-search" }, h("i", { className: "fas fa-search c-search__icon", "aria-hidden": "true" }), h(Input, p));
  }
  /** 이름표 + 입력 한 칸. layout stack(위아래)·inline(왼쪽 이름표), labelWidth 120·96, full(격자 한 줄 다 차지), required, help, error */
  function FormField(p) {
    var inline = p.layout === "inline";
    return h("div", { className: cx("c-field", inline && "c-field--inline", inline && p.labelWidth === 96 && "c-field--sm", inline && p.full && "c-field--top", p.full && "c-span-all") },
      h("label", { className: "c-field__label", htmlFor: p.htmlFor }, p.label, p.required && h("span", { className: "c-field__required" }, "*")),
      p.children,
      (p.error || p.help) && h("span", { className: cx("c-field__help", p.error && "c-field__help--error") }, p.error || p.help));
  }
  /** 폼 격자 - cols 1·2·3 열 */
  function FormGrid(p) { return h("div", { className: cx("c-form-grid", "c-cols-" + pick(p.cols, [1, 2, 3], 2)) }, p.children); }
  /** 폼 버튼 줄 - 오른쪽 정렬. 순서는 취소(목록으로) → 삭제 → 저장 */
  function FormActions(p) { return h("div", { className: cx("c-form-actions", p.mt && "c-mt-" + p.mt) }, p.children); }

  // ─── 목록 ─────────────────────────────────────────

  /** 표. columns [{ key, title, align, render(row) }], rows, rowKey, striped(기본 켬)·hover(기본 켬), onRowClick, empty */
  function Table(p) {
    var cols = p.columns || [], rows = p.rows || [];
    var striped = p.striped !== false, hover = p.hover !== false;
    return h("table", { className: cx("c-table", striped && "c-table--striped", hover && "c-table--hover", p.onRowClick && "c-table--clickable") },
      h("thead", null, h("tr", null, cols.map(function (c) { return h("th", { key: c.key, className: c.align && "c-align-" + c.align }, c.title); }))),
      h("tbody", null, rows.length === 0
        ? h("tr", null, h("td", { colSpan: cols.length, className: "c-table__empty" }, p.empty || h(EmptyState, null)))
        : rows.map(function (r, i) {
          return h("tr", { key: p.rowKey ? r[p.rowKey] : i, onClick: p.onRowClick && function () { p.onRowClick(r); } },
            cols.map(function (c) { return h("td", { key: c.key, className: c.align && "c-align-" + c.align }, c.render ? c.render(r) : r[c.key]); }));
        })));
  }
  /** 상세 보기 (읽기 전용). items [{ label, value, full }], columns 1·2 (full 은 한 줄 전체) */
  function Descriptions(p) {
    var cols = pick(p.columns, [1, 2], 2), lines = [], cur = [];
    (p.items || []).forEach(function (it) {
      if (it.full && cur.length) { lines.push(cur); cur = []; }
      cur.push(it);
      if (it.full || cur.length === cols) { lines.push(cur); cur = []; }
    });
    if (cur.length) lines.push(cur);
    return h("table", { className: "c-desc" }, h("tbody", null, lines.map(function (line, i) {
      return h("tr", { key: i }, line.map(function (it) {
        return h(Fragment, { key: it.label }, h("th", null, it.label), h("td", { colSpan: it.full ? cols * 2 - 1 : 1 }, it.value));
      }));
    })));
  }
  /** 페이지 넘김. page(1부터), totalPages, onChange(page), window(보일 번호 수, 기본 5) */
  function Pagination(p) {
    var total = Math.max(1, p.totalPages || 1), page = Math.min(Math.max(1, p.page || 1), total), win = p.window || 5;
    var start = Math.max(1, Math.min(page - Math.floor(win / 2), total - win + 1)), nums = [];
    for (var n = start; n <= Math.min(total, start + win - 1); n++) nums.push(n);
    function go(n) { return function () { if (p.onChange) p.onChange(n); }; }
    function cell(key, label, n, opts) {
      return h("li", { key: key }, h("button", { type: "button", className: "c-page", onClick: go(n), disabled: opts.disabled, "aria-current": opts.current ? "page" : undefined, "aria-label": opts.aria }, label));
    }
    return h("nav", { "aria-label": "페이지" }, h("ul", { className: "c-pagination" },
      cell("prev", "«", page - 1, { disabled: page === 1, aria: "이전" }),
      nums.map(function (n) { return cell(n, n, n, { current: n === page }); }),
      cell("next", "»", page + 1, { disabled: page === total, aria: "다음" })));
  }
  /** 목록 머리 - 제목 + 총 건수(작게) + 오른쪽 버튼 */
  function PageHeader(p) {
    return h("div", { className: "c-page-header" },
      h("h1", { className: "c-page-header__title" }, p.title),
      p.count !== undefined && h("span", { className: "c-page-header__count" }, p.count),
      p.actions && h("div", { className: "c-page-header__actions" }, p.actions));
  }
  /** 도구 줄 - 검색칸 왼쪽, 버튼(children) 오른쪽 */
  function Toolbar(p) {
    return h("div", { className: "c-toolbar" }, p.search && h(SearchInput, p.search), h("div", { className: "c-toolbar__spacer" }), p.children);
  }
  /** 펼침 메뉴. label(누르는 버튼 글자), variant(버튼 색), items [{ key, label, icon, active, danger, divider, onClick }], open, inline(견본용 - 버튼 아래 흐름에 그대로 펼침) */
  function Dropdown(p) {
    var st = React.useState(!!p.open), open = p.inline ? true : st[0], setOpen = st[1];
    return h("div", { className: "c-dropdown" },
      h(Button, { variant: p.variant || "primary", onClick: function () { setOpen(!open); } }, p.label, h(Icon, { name: "fas fa-angle-down" })),
      open && h("ul", { role: "menu", className: cx("c-dropdown__menu", p.inline ? "c-dropdown__menu--static" : "c-dropdown__menu--floating") },
        (p.items || []).map(function (it, i) {
          if (it.divider) return h("li", { key: "d" + i, role: "separator", className: "c-dropdown__divider" });
          return h("li", { key: it.key || it.label }, h("button", {
            type: "button", role: "menuitem", onClick: it.onClick,
            className: cx("c-dropdown__item", it.active && "c-dropdown__item--active", it.danger && "c-dropdown__item--danger"),
          }, h(Icon, { name: it.icon }), it.label));
        })));
  }
  /** 경로 표시. items [{ label, href, icon, onClick }] - 마지막이 지금 화면 */
  function Breadcrumb(p) {
    var items = p.items || [];
    return h("nav", { "aria-label": "경로" }, h("ol", { className: "c-breadcrumb" }, items.map(function (it, i) {
      var last = i === items.length - 1;
      return h(Fragment, { key: i },
        h("li", { "aria-current": last ? "page" : undefined }, last ? it.label : h("a", { href: it.href, onClick: it.onClick }, it.icon && h(Icon, { name: it.icon, gap: true }), it.label)),
        !last && h("li", { className: "c-breadcrumb__sep", "aria-hidden": "true" }));
    })));
  }

  // ─── 겹침 ─────────────────────────────────────────

  /** 모달 (필드 6개 이하 폼). open, title, onClose, footer, inline(견본용 - 화면 고정 대신 부모 안에) */
  function Modal(p) {
    if (!p.open) return null;
    return h("div", { className: cx("c-overlay", p.inline && "c-overlay--inline"), onClick: function (e) { if (e.target === e.currentTarget && p.onClose) p.onClose(); } },
      h("div", { role: "dialog", "aria-modal": "true", className: "c-modal" },
        h("div", { className: "c-modal__header" },
          h("h5", { className: "c-modal__title" }, p.title),
          h("button", { type: "button", className: "c-modal__close", onClick: p.onClose, "aria-label": "닫기" }, h(Icon, { name: "fas fa-times" }))),
        h("div", { className: "c-modal__body" }, p.children),
        p.footer && h("div", { className: "c-modal__footer" }, p.footer)));
  }
  /** 오른쪽 드로워 (필드 7개 이상 폼, 너비 720). open, title, onClose, footer, destroyOnClose(기본 켬), inline(견본용) */
  function Drawer(p) {
    var open = !!p.open, keep = p.destroyOnClose === false;
    return h(Fragment, null,
      h("div", { className: cx("c-drawer-overlay", p.inline && "c-drawer-overlay--inline"), "data-open": open, onClick: p.onClose }),
      h("aside", { role: "dialog", "aria-modal": "true", "aria-hidden": !open, className: cx("c-drawer", p.inline && "c-drawer--inline"), "data-open": open },
        h("div", { className: "c-drawer__header" },
          h("h3", { className: "c-drawer__title" }, p.title),
          h("button", { type: "button", className: "c-drawer__close", onClick: p.onClose, "aria-label": "닫기" }, h(Icon, { name: "fas fa-times" }))),
        h("div", { className: "c-drawer__body" }, open || keep ? p.children : null),
        p.footer && h("div", { className: "c-drawer__footer" }, p.footer)));
  }

  // ─── 관리자 틀 ─────────────────────────────────────

  /** 어두운 사이드바. brand { name, logo }, user { name, avatar }, search(true 또는 placeholder), sections [{ title, items }], activeKey, onSelect(key)
   *  item = { key, label, icon, badge: { text, tone }, children: [item] }  - 하위 항목이 activeKey 면 부모가 펼쳐진다 */
  function Sidebar(p) {
    function hasActive(it) { return it.key === p.activeKey || (it.children || []).some(hasActive); }
    function item(it, child) {
      var kids = it.children || [], open = kids.length > 0 && hasActive(it);
      return h("li", { key: it.key },
        h("button", {
          type: "button", className: "c-nav-item", onClick: function () { if (p.onSelect) p.onSelect(it.key); },
          "aria-current": it.key === p.activeKey ? "page" : undefined, "aria-expanded": kids.length ? open : undefined,
        },
          h("i", { className: cx("c-nav-item__icon", it.icon || (child ? "far fa-circle" : "fas fa-circle")), "aria-hidden": "true" }),
          h("span", { className: "c-nav-item__label" }, it.label),
          it.badge && h(Badge, { tone: it.badge.tone || "info" }, it.badge.text),
          kids.length > 0 && h("i", { className: "fas fa-angle-left c-nav-item__chevron", "aria-hidden": "true" })),
        open && h("ul", { className: "c-nav-children" }, kids.map(function (k) { return item(k, true); })));
    }
    return h("aside", { className: cx("c-sidebar", p.static && "c-sidebar--static") },
      p.brand && h("div", { className: "c-sidebar__brand" }, p.brand.logo && h("img", { src: p.brand.logo, alt: "" }), h("span", { className: "c-sidebar__brand-name" }, p.brand.name)),
      p.user && h("div", { className: "c-sidebar__user" }, p.user.avatar && h("img", { src: p.user.avatar, alt: "" }), h("span", { className: "c-sidebar__user-name" }, p.user.name)),
      p.search && h("div", { className: "c-sidebar__search" },
        h("input", { placeholder: typeof p.search === "string" ? p.search : "검색", "aria-label": "메뉴 검색" }),
        h("button", { type: "button", "aria-label": "검색" }, h(Icon, { name: "fas fa-search" }))),
      h("nav", null, (p.sections || []).map(function (s, i) {
        return h(Fragment, { key: i }, s.title && h("div", { className: "c-sidebar__section" }, s.title),
          h("ul", { className: "c-sidebar__nav" }, (s.items || []).map(function (it) { return item(it, false); })));
      })));
  }
  /** 흰 상단바. left / right: [{ key, label, icon, badge: { text, tone }, onClick }] */
  function Navbar(p) {
    function group(items, end) {
      return h("ul", { className: cx("c-navbar__group", end && "c-navbar__group--end") }, (items || []).map(function (it, i) {
        return h("li", { key: it.key || i }, h("button", { type: "button", className: "c-navbar__link", onClick: it.onClick, "aria-label": it.label ? undefined : it.ariaLabel },
          h(Icon, { name: it.icon }), it.label, it.badge && h(Badge, { tone: it.badge.tone || "danger", pill: true }, it.badge.text)));
      }));
    }
    return h("nav", { className: "c-navbar" }, group(p.left, false), group(p.right, true));
  }
  /** 하단. left / right 는 글자나 요소 */
  function Footer(p) { return h("footer", { className: "c-footer" }, h("div", null, p.left), h("div", null, p.right)); }
  /** 본문 머리 - 제목 + 오른쪽 경로 */
  function ContentHeader(p) {
    return h("div", { className: "c-content-header" }, h("h1", { className: "c-content-header__title" }, p.title), p.breadcrumb && h(Breadcrumb, { items: p.breadcrumb }));
  }
  /** 일반 페이지 본문 상자 (흰 바탕). 대시보드는 쓰지 않는다 */
  function PageBox(p) { return h("div", { className: "c-page-box" }, p.children); }
  /** 관리자 틀 - 사이드바 + (상단바 · 본문 · 하단) */
  function AdminLayout(p) {
    return h("div", { className: cx("c-root c-layout", p.collapsed && "c-layout--collapsed") }, p.sidebar,
      h("div", { className: "c-layout__main" }, p.navbar, p.header, h("main", { className: "c-layout__content" }, p.children), p.footer));
  }
  /** 둥근 사진. size sm(32)·md(40) */
  function Avatar(p) { return h("img", { src: p.src, alt: p.alt || "", className: cx("c-avatar", p.size === "sm" && "c-avatar--sm") }); }

  // ─── 속성 목록 (lint 규칙·문서의 원본) ──────────────
  var V = { tone: TONES, gap: GAPS };
  var PROPS = {
    Icon: { name: null, gap: null },
    Row: { as: null, gap: V.gap, align: ["start", "center", "end", "baseline", "stretch"], justify: ["start", "center", "end", "between"], wrap: null, grow: null, pad: V.gap, mt: [1, 2, 3, 4], span: ["all"], children: null },
    Stack: { as: null, gap: V.gap, align: ["start", "center", "end", "baseline", "stretch"], justify: ["start", "center", "end", "between"], wrap: null, grow: null, pad: V.gap, mt: [1, 2, 3, 4], span: ["all"], children: null },
    Grid: { as: null, cols: [1, 2, 3, 4, 6, 12], gap: V.gap, align: ["start", "center", "end", "stretch"], pad: V.gap, mt: [1, 2, 3, 4], children: null },
    Col: { span: [3, 4, 6, 8, 12], mt: [1, 2, 3, 4], children: null },
    Text: { as: null, size: ["h1", "h2", "h3", "h4", "h5", "h6", "base", "ui", "sm", "xs"], tone: ["muted", "heading", "body", "danger", "success", "primary"], weight: ["light", "regular", "semibold", "bold"], mono: null, caps: null, strike: null, children: null },
    Button: { variant: TONES.slice(0, 8).concat(["default", "link"]), outline: null, size: ["lg", "sm", "xs"], block: null, icon: null, disabled: null, type: ["button", "submit", "reset"], title: null, ariaLabel: null, onClick: null, children: null },
    InspectionButton: { status: ["pass", "fail", "pending"], selected: null, size: ["sm", "xs"], disabled: null, onClick: null, children: null },
    Badge: { tone: TONES, pill: null, soft: null, children: null },
    Tag: { tone: TONES, soft: null, icon: null, children: null },
    Alert: { tone: ["success", "info", "warning", "danger"], title: null, children: null },
    Card: { title: null, icon: null, accent: TONES, tools: null, extra: null, onCollapse: null, onClose: null, variant: ["section"], flush: null, footer: null, children: null },
    SmallBox: { value: null, suffix: null, label: null, tone: TONES, icon: null, more: null, href: null, onMore: null },
    InfoBox: { icon: null, tone: TONES, label: null, value: null },
    Progress: { value: null, tone: TONES, size: ["sm"], label: null },
    Skeleton: { shape: ["line", "title", "circle", "button"], width: [90, 75, 60, 40] },
    EmptyState: { icon: null, message: null, action: null },
    Tooltip: { text: null, placement: ["top", "bottom"], open: null, children: null },
    Input: { id: null, name: null, type: null, value: null, defaultValue: null, placeholder: null, readOnly: null, disabled: null, invalid: null, onChange: null, onKeyDown: null },
    Textarea: { id: null, name: null, rows: null, value: null, defaultValue: null, placeholder: null, readOnly: null, disabled: null, invalid: null, onChange: null },
    Select: { id: null, name: null, options: null, value: null, defaultValue: null, disabled: null, invalid: null, onChange: null },
    Checkbox: { name: null, value: null, checked: null, defaultChecked: null, disabled: null, onChange: null, children: null },
    Radio: { name: null, value: null, checked: null, defaultChecked: null, disabled: null, onChange: null, children: null },
    Toggle: { checked: null, disabled: null, onChange: null, label: null },
    SearchInput: { value: null, defaultValue: null, placeholder: null, onChange: null, onKeyDown: null },
    FormField: { label: null, htmlFor: null, layout: ["stack", "inline"], labelWidth: [120, 96], full: null, required: null, help: null, error: null, children: null },
    FormGrid: { cols: [1, 2, 3], children: null },
    FormActions: { mt: [1, 2, 3, 4], children: null },
    Table: { columns: null, rows: null, rowKey: null, striped: null, hover: null, onRowClick: null, empty: null },
    Descriptions: { items: null, columns: [1, 2] },
    Pagination: { page: null, totalPages: null, onChange: null, window: null },
    PageHeader: { title: null, count: null, actions: null },
    Toolbar: { search: null, children: null },
    Dropdown: { label: null, variant: TONES.slice(0, 8).concat(["default"]), items: null, open: null, inline: null },
    Breadcrumb: { items: null },
    Modal: { open: null, title: null, onClose: null, footer: null, inline: null, children: null },
    Drawer: { open: null, title: null, onClose: null, footer: null, destroyOnClose: null, inline: null, children: null },
    Sidebar: { brand: null, user: null, search: null, sections: null, activeKey: null, onSelect: null, static: null },
    Navbar: { left: null, right: null },
    Footer: { left: null, right: null },
    ContentHeader: { title: null, breadcrumb: null },
    PageBox: { children: null },
    AdminLayout: { sidebar: null, navbar: null, header: null, footer: null, collapsed: null, children: null },
    Avatar: { src: null, alt: null, size: ["sm", "md"] },
  };

  return {
    Icon: Icon, Row: Row, Stack: Stack, Grid: Grid, Col: Col, Text: Text,
    Button: Button, InspectionButton: InspectionButton,
    Badge: Badge, Tag: Tag, Alert: Alert, Card: Card, SmallBox: SmallBox, InfoBox: InfoBox, Progress: Progress, Skeleton: Skeleton, EmptyState: EmptyState, Tooltip: Tooltip,
    Input: Input, Textarea: Textarea, Select: Select, Checkbox: Checkbox, Radio: Radio, Toggle: Toggle, SearchInput: SearchInput, FormField: FormField, FormGrid: FormGrid, FormActions: FormActions,
    Table: Table, Descriptions: Descriptions, Pagination: Pagination, PageHeader: PageHeader, Toolbar: Toolbar, Dropdown: Dropdown, Breadcrumb: Breadcrumb,
    Modal: Modal, Drawer: Drawer,
    Sidebar: Sidebar, Navbar: Navbar, Footer: Footer, ContentHeader: ContentHeader, PageBox: PageBox, AdminLayout: AdminLayout, Avatar: Avatar,
    __props: PROPS,
  };
});
