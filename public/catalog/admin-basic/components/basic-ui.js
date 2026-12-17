/* 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다 - 견본 카드용 묶음. window.BasicUI */
"use strict";
var BasicUI = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // react-global:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "react-global:react/jsx-runtime"(exports, module) {
      var R = window.React;
      var jsx7 = (t, p, k) => R.createElement(t, k === void 0 ? p : { ...p, key: k });
      module.exports = { jsx: jsx7, jsxs: jsx7, Fragment: R.Fragment };
    }
  });

  // react-global:react
  var require_react = __commonJS({
    "react-global:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // src/components/admin/ui/index.ts
  var index_exports = {};
  __export(index_exports, {
    ALL: () => ALL,
    Badge: () => Badge,
    Box: () => Box,
    Button: () => Button,
    Callout: () => Callout,
    Card: () => Card,
    CardHead: () => CardHead,
    Checkbox: () => Checkbox,
    Chip: () => Chip,
    ColumnFilter: () => ColumnFilter,
    CycleFilter: () => CycleFilter,
    Divider: () => Divider,
    Drawer: () => Drawer,
    EmptyState: () => EmptyState,
    Field: () => Field,
    FileButton: () => FileButton,
    FormField: () => FormField,
    Grid: () => Grid,
    Icon: () => Icon,
    IconButton: () => IconButton,
    Input: () => Input,
    ItemButton: () => ItemButton,
    MetricCard: () => MetricCard,
    MetricGrid: () => MetricGrid,
    Modal: () => Modal,
    Muted: () => Muted,
    Pagination: () => Pagination,
    PerPageToggle: () => PerPageToggle,
    ProgressBar: () => ProgressBar,
    Radio: () => Radio,
    Range: () => Range,
    ResetFiltersButton: () => ResetFiltersButton,
    Row: () => Row,
    ScrollX: () => ScrollX,
    SearchInput: () => SearchInput,
    SectionTitle: () => SectionTitle,
    Select: () => Select,
    SortHeader: () => SortHeader,
    Stack: () => Stack,
    StatCard: () => StatCard,
    StatusDot: () => StatusDot,
    TableStateRow: () => TableStateRow,
    TableToolbar: () => TableToolbar,
    Tabs: () => Tabs,
    Text: () => Text,
    TextButton: () => TextButton,
    Textarea: () => Textarea,
    Toggle: () => Toggle,
    ToolbarCount: () => ToolbarCount,
    ToolbarSpacer: () => ToolbarSpacer,
    VDivider: () => VDivider,
    buttonClass: () => buttonClass,
    cx: () => cx,
    facetFilter: () => facetFilter,
    pickLayout: () => pickLayout,
    splitProps: () => splitProps,
    toStyle: () => toStyle,
    useSafeClose: () => useSafeClose
  });

  // src/components/admin/ui/props.ts
  var sp = (v) => v === void 0 ? void 0 : v === "auto" ? "auto" : v === 0 ? 0 : v < 0 ? `calc(var(--s-${-v}) * -1)` : `var(--s-${v})`;
  var spSeq = (v) => v === void 0 ? void 0 : Array.isArray(v) ? v.map((x) => sp(x) ?? 0).join(" ") : sp(v);
  var TONE = {
    default: "var(--fg1)",
    secondary: "var(--fg2)",
    muted: "var(--fg3)",
    disabled: "var(--fg-disabled)",
    inherit: "inherit",
    white: "var(--c-white)",
    danger: "var(--c-danger)",
    success: "var(--c-success)",
    warning: "var(--c-warning)",
    info: "var(--c-info)",
    violet: "var(--c-violet)",
    neutral: "var(--c-neutral)",
    accent: "var(--c-accent)",
    border: "var(--border-default)",
    brand: "var(--color-brand)",
    "on-brand": "var(--fg-on-brand)"
  };
  var SURFACE = {
    page: "var(--bg-page)",
    canvas: "var(--bg-canvas)",
    panel: "var(--bg-panel)",
    hover: "var(--bg-hover)",
    active: "var(--bg-active)",
    transparent: "transparent",
    border: "var(--border-default)",
    subtle: "var(--border-subtle)",
    danger: "var(--c-danger-bg)",
    success: "var(--c-success-bg)",
    warning: "var(--c-warning-bg)",
    info: "var(--c-info-bg)",
    violet: "var(--c-violet-bg)",
    neutral: "var(--c-neutral-bg)",
    accent: "var(--c-accent-bg)",
    brand: "var(--color-brand)",
    "accent-solid": "var(--c-accent)",
    "danger-solid": "var(--c-danger)",
    "info-solid": "var(--c-info)",
    "warning-solid": "var(--c-warning)",
    strong: "var(--border-strong)",
    ink: "var(--black-80)",
    tip: "var(--c-chart-tip)"
  };
  var LINE = {
    default: "var(--border-default)",
    subtle: "var(--border-subtle)",
    strong: "var(--border-strong)",
    chart: "var(--c-chart-line)",
    danger: "var(--c-danger)",
    "danger-line": "var(--c-danger-line)",
    "warning-line": "var(--c-warning-line)",
    "success-line": "var(--c-success-line)",
    "info-line": "var(--c-info-line)",
    accent: "var(--c-accent)",
    "accent-line": "var(--c-accent-line)",
    secondary: "var(--fg2)"
  };
  var line = (v, w = 1, dashed) => v ? `${w}px ${dashed ? "dashed" : "solid"} ${LINE[v]}` : void 0;
  var ALIGN = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" };
  var JUSTIFY = { start: "flex-start", center: "center", end: "flex-end", between: "space-between", around: "space-around" };
  var WEIGHT = { regular: 400, medium: 500, strong: 600, bold: 700 };
  var ANCHOR = { center: "translateX(-50%)", above: "translate(-50%, -100%)", middle: "translate(-50%, -50%)" };
  var WIDTH_MOTION = { ease: "width 0.6s ease", snap: "width 300ms var(--ease-snap)", spring: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)" };
  var WS = { nowrap: "nowrap", pre: "pre-wrap", "pre-line": "pre-line", normal: "normal" };
  var KEYS = [
    "m",
    "mt",
    "mb",
    "ml",
    "mr",
    "w",
    "minW",
    "maxW",
    "h",
    "minH",
    "maxH",
    "flex",
    "grow",
    "shrink",
    "basis",
    "self",
    "gridCol",
    "position",
    "top",
    "right",
    "bottom",
    "left",
    "inset",
    "z",
    "gap",
    "rowGap",
    "colGap",
    "align",
    "justify",
    "wrap",
    "p",
    "px",
    "py",
    "pt",
    "pb",
    "pl",
    "pr",
    "bg",
    "bgColor",
    "radius",
    "border",
    "borderTop",
    "borderBottom",
    "borderLeft",
    "borderRight",
    "borderWidth",
    "overflow",
    "overflowX",
    "overflowY",
    "contain",
    "clickable",
    "dim",
    "ring",
    "fit",
    "ratio",
    "listNone",
    "fixedTable",
    "valign",
    "noEvents",
    "anchor",
    "dashed",
    "bare",
    "shadow",
    "hoverBg",
    "animateWidth",
    "cursor",
    "fitPos",
    "size",
    "weight",
    "fs",
    "tone",
    "color",
    "textAlign",
    "ws",
    "truncate",
    "clamp",
    "breakWord",
    "wordBreak",
    "ellipsis",
    "leading",
    "tabular",
    "underline",
    "noDecoration"
  ];
  function toStyle(p) {
    const s = {
      margin: spSeq(p.m),
      marginTop: sp(p.mt),
      marginBottom: sp(p.mb),
      marginLeft: sp(p.ml),
      marginRight: sp(p.mr),
      width: p.w,
      minWidth: p.minW,
      maxWidth: p.maxW,
      height: p.h,
      minHeight: p.minH,
      maxHeight: p.maxH,
      flex: p.flex,
      flexGrow: p.grow,
      flexShrink: p.shrink,
      flexBasis: p.basis,
      alignSelf: p.self && ALIGN[p.self],
      gridColumn: p.gridCol,
      position: p.position,
      top: p.top,
      right: p.right,
      bottom: p.bottom,
      left: p.left,
      inset: p.inset,
      zIndex: p.z,
      gap: sp(p.gap),
      rowGap: sp(p.rowGap),
      columnGap: sp(p.colGap),
      alignItems: p.align && ALIGN[p.align],
      justifyContent: p.justify && JUSTIFY[p.justify],
      flexWrap: p.wrap ? "wrap" : void 0,
      padding: p.bare && p.p === void 0 ? 0 : spSeq(p.p),
      paddingTop: sp(p.pt ?? p.py),
      paddingBottom: sp(p.pb ?? p.py),
      paddingLeft: sp(p.pl ?? p.px),
      paddingRight: sp(p.pr ?? p.px),
      background: p.bgColor ?? (p.bg ? SURFACE[p.bg] : p.bare ? "none" : void 0),
      borderRadius: p.radius && `var(--radius-${p.radius})`,
      border: line(p.border, p.borderWidth, p.dashed) ?? (p.bare ? 0 : void 0),
      borderTop: line(p.borderTop, p.borderWidth, p.dashed),
      borderBottom: line(p.borderBottom, p.borderWidth, p.dashed),
      borderLeft: line(p.borderLeft, p.borderWidth, p.dashed),
      borderRight: line(p.borderRight, p.borderWidth, p.dashed),
      overflow: p.truncate || p.ellipsis ? "hidden" : p.overflow,
      overflowX: p.overflowX,
      overflowY: p.overflowY,
      overscrollBehavior: p.contain ? "contain" : void 0,
      cursor: p.clickable ? "pointer" : p.cursor,
      opacity: p.dim ? 0.5 : void 0,
      boxShadow: p.ring ? `inset 0 0 0 1px ${LINE[p.ring]}` : p.shadow && `var(--shadow-${p.shadow})`,
      objectPosition: p.fitPos,
      transition: p.animateWidth && WIDTH_MOTION[p.animateWidth],
      objectFit: p.fit,
      aspectRatio: p.ratio,
      listStyle: p.listNone ? "none" : void 0,
      tableLayout: p.fixedTable ? "fixed" : void 0,
      verticalAlign: p.valign,
      pointerEvents: p.noEvents ? "none" : void 0,
      transform: p.anchor && ANCHOR[p.anchor],
      font: p.size && `var(--t-${p.size}${p.weight === "medium" || p.weight === "strong" ? `-${p.weight}` : ""})`,
      fontWeight: p.weight && (!p.size || p.weight === "bold") ? WEIGHT[p.weight] : void 0,
      fontSize: p.fs && `var(--fs-${p.fs})`,
      color: p.color ?? (p.tone && TONE[p.tone]),
      textAlign: p.textAlign,
      whiteSpace: p.truncate ? "nowrap" : p.ws && WS[p.ws],
      textOverflow: p.truncate || p.ellipsis ? "ellipsis" : void 0,
      wordBreak: p.wordBreak,
      lineHeight: p.leading && `var(--lh-${p.leading})`,
      overflowWrap: p.breakWord ? "anywhere" : void 0,
      fontVariantNumeric: p.tabular ? "tabular-nums" : void 0,
      textDecoration: p.underline ? "underline" : p.noDecoration ? "none" : void 0
    };
    if (p.hoverBg) s["--hover-bg"] = SURFACE[p.hoverBg];
    if (p.clamp) Object.assign(s, { overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: p.clamp, WebkitBoxOrient: "vertical" });
    for (const k of Object.keys(s)) if (s[k] === void 0) delete s[k];
    return s;
  }
  function splitProps(props) {
    const own = {}, rest = {};
    for (const [k, v] of Object.entries(props)) (KEYS.includes(k) ? own : rest)[k] = v;
    return [own, rest];
  }
  var LAYOUT_KEYS = ["m", "mt", "mb", "ml", "mr", "w", "minW", "maxW", "h", "minH", "maxH", "flex", "grow", "shrink", "basis", "self", "gridCol", "position", "top", "right", "bottom", "left", "inset", "z"];
  function pickLayout(props) {
    const own = {}, rest = {};
    for (const [k, v] of Object.entries(props)) (LAYOUT_KEYS.includes(k) ? own : rest)[k] = v;
    const s = toStyle(own);
    return [Object.keys(s).length ? s : void 0, rest];
  }

  // src/components/admin/ui/controls.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function cx(...parts) {
    return parts.filter(Boolean).join(" ");
  }
  function Icon(props) {
    const [layout, { name, size, color, spin, flip, className, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "i",
      {
        "aria-hidden": true,
        className: cx("ph s-icon", name.startsWith("ph-") ? name : `ph-${name}`, className),
        style: { fontSize: size && `var(--icon-${size})`, color, ...spin ? { animation: "spin 1s linear infinite" } : {}, ...flip ? { transform: "rotate(180deg)" } : {}, ...layout },
        ...rest
      }
    );
  }
  function buttonClass({ variant = "outline", size = "md", tone, block, underline, solid, className }) {
    return cx(
      variant === "plain" ? "s-btn-plain" : `s-btn s-btn-${variant} is-${size}`,
      tone && `is-tone-${tone}`,
      block && "is-block",
      underline && "is-underline",
      solid && "is-solid",
      className
    );
  }
  function Button(props) {
    const [layout, { variant, size, tone, icon, loading, block, underline, solid, className, disabled, children, type = "button", ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type, style: layout, className: buttonClass({ variant, size, tone, block, underline, solid, className }), disabled: disabled || loading, ...rest, children: [
      loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "circle-notch", size: 14, spin: true }) : icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: icon, size: size === "xs" ? 12 : 14 }) : null,
      children
    ] });
  }
  function FileButton({ children, icon, disabled, variant = "outline", size = "sm", ...input }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: cx(buttonClass({ variant, size }), "is-file"), "aria-disabled": disabled || void 0, children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: icon, size: 16 }),
      children,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "file", disabled, className: "s-visually-hidden", ...input })
    ] });
  }
  function IconButton(props) {
    const [layout, { icon, iconSize, size = "md", tone, dashed, className, children, type = "button", spin, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type, style: layout, className: cx("s-icon-btn", `is-${size}`, tone && `is-tone-${tone}`, dashed && "is-dashed", className), ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: icon, size: iconSize ?? (size === "xs" || size === "sm" ? 14 : size === "xl" ? 20 : 16), spin }),
      children
    ] });
  }
  function Toggle({ checked, label, className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", role: "switch", "aria-checked": checked, "aria-label": label, className: cx("s-toggle", checked && "is-on", className), ...rest, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "s-toggle-knob" }) });
  }
  function ItemButton(props) {
    const [layout, { variant = "card", size = "md", direction = "column", active, className, type = "button", ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type,
        style: layout,
        className: cx("s-item-btn", `is-${variant}`, size === "sm" && "is-sm", direction === "row" && "is-row", active && "is-active", className),
        ...rest
      }
    );
  }
  function Chip(props) {
    const [layout, { className, type = "button", ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type, style: layout, className: cx("s-chip", className), ...rest });
  }
  function TextButton(props) {
    const [layout, { tone = "muted", gap, className, type = "button", ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type, style: gap ? { ...layout, gap: `var(--s-${gap})` } : layout, className: cx("s-text-btn", `is-${tone}`, className), ...rest });
  }
  function Input(props) {
    const [layout, { size = "lg", state, filled, className, ref, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ref, style: layout, className: cx("s-input", `is-${size}`, state && `is-${state}`, filled && "is-filled", className), ...rest });
  }
  function Range(props) {
    const [layout, { className, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "range", style: layout, className: cx("s-range", className), ...rest });
  }
  function Textarea(props) {
    const [layout, { resize = "vertical", className, ref, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", { ref, style: layout, className: cx("s-input", "is-area", resize === "none" && "is-fixed", className), ...rest });
  }
  function Select(props) {
    const [layout, { size = "md", color, strong, className, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", { className: cx("s-select", `is-${size}`, strong && "is-strong", className), style: { ...layout, color }, ...rest });
  }
  function Checkbox(props) {
    const [layout, { className, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "checkbox", style: layout, className: cx("s-checkbox-input", className), ...rest });
  }
  function Radio({ children, disabled, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: "s-radio", "aria-disabled": disabled || void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { type: "radio", disabled, ...rest }),
      children
    ] });
  }
  function SearchInput(props) {
    const [style, { className, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: cx("s-search", className), style, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "magnifying-glass", size: 14, color: "var(--fg3)" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", { ...rest })
    ] });
  }
  function Tabs({ items, value, onChange, variant = "underline", accent, className, label }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { role: "tablist", "aria-label": label, className: cx("s-tabs", `is-${variant}`, accent && "is-accent", className), children: items.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        role: "tab",
        id: t.id,
        "aria-selected": value === t.key,
        "aria-controls": t.controls,
        "data-ev": t.ev,
        className: "s-tab",
        onClick: () => onChange(t.key),
        children: [
          t.icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: t.icon, size: variant === "chip" ? 14 : 16 }),
          t.label,
          t.count !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "s-tab-count", children: t.count })
        ]
      },
      t.key
    )) });
  }

  // src/components/admin/ui/filter-bar.tsx
  var import_react = __toESM(require_react());

  // src/components/admin/ui/box.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  function Box({ as = "div", display, direction, cols, vars, className, ref, ...props }) {
    const [own, rest] = splitProps(props);
    const style = toStyle(own);
    if (display) style.display = display;
    if (direction) style.flexDirection = direction;
    if (cols !== void 0) style.gridTemplateColumns = typeof cols === "number" ? `repeat(${cols}, minmax(0, 1fr))` : cols;
    if (vars) Object.assign(style, vars);
    const El = as;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(El, { ref, className: cx(own.hoverBg && "s-hover-bg", className) || void 0, style: Object.keys(style).length ? style : void 0, ...rest });
  }
  function Row({ inline, ...p }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { display: inline ? "inline-flex" : "flex", ...p });
  }
  function Stack({ inline, ...p }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { display: inline ? "inline-flex" : "flex", direction: "column", ...p });
  }
  function Grid(p) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { display: "grid", ...p });
  }
  function Text({ as = "span", ...p }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { as, ...p });
  }
  function Muted(p) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Text, { size: "sub", tone: "muted", ...p });
  }
  function ProgressBar({ value, color, fill, track = "border", h = 4, motion, ...layout }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { h, bg: track, radius: "sm", overflow: "hidden", ...layout, children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { h: "100%", w: `${value}%`, bgColor: color, bg: fill, radius: "sm", animateWidth: motion }) });
  }
  function ScrollX({ className, ...p }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { overflowX: "auto", className: cx(className), ...p });
  }
  function VDivider({ h = 20, ...p }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Box, { w: 1, h, bg: "border", shrink: 0, ...p });
  }

  // src/components/admin/ui/filter-bar.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime());
  var ALL = "all";
  function StableLabel({ labels, current }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s-stable", children: labels.map((l) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { "aria-hidden": l !== current, className: l === current ? "is-cur" : void 0, children: l }, l)) });
  }
  function ColumnFilter({ label, value, options, onChange, variant = "header", locked, lockedTitle }) {
    const [open, setOpen] = (0, import_react.useState)(false);
    const [pos, setPos] = (0, import_react.useState)(null);
    const btnRef = (0, import_react.useRef)(null);
    const menuRef = (0, import_react.useRef)(null);
    const active = value !== ALL;
    const current = options.find((o) => o.value === value);
    (0, import_react.useEffect)(() => {
      if (!open) return;
      const close = (e) => {
        if (e.type === "keydown" && e.key !== "Escape") return;
        if (e.type === "mousedown" && (menuRef.current?.contains(e.target) || btnRef.current?.contains(e.target))) return;
        setOpen(false);
      };
      document.addEventListener("mousedown", close);
      document.addEventListener("keydown", close);
      window.addEventListener("scroll", close, true);
      window.addEventListener("resize", close);
      return () => {
        document.removeEventListener("mousedown", close);
        document.removeEventListener("keydown", close);
        window.removeEventListener("scroll", close, true);
        window.removeEventListener("resize", close);
      };
    }, [open]);
    if (locked) {
      const text = current?.label ?? `\uB2F4\uB2F9 ${label}`;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: `s-col-filter is-${variant} is-active is-locked`, title: lockedTitle, children: [
        variant === "pill" ? `${label}: ${text}` : text,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "lock-simple" })
      ] });
    }
    const pick = (v) => {
      onChange(v);
      setOpen(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          ref: btnRef,
          type: "button",
          className: `s-col-filter is-${variant}${active ? " is-active" : ""}`,
          "aria-haspopup": "listbox",
          "aria-expanded": open,
          onClick: (e) => {
            e.stopPropagation();
            const r = e.currentTarget.getBoundingClientRect();
            setPos({ left: Math.max(8, Math.min(r.left, window.innerWidth - 208)), top: r.bottom + 6 });
            setOpen((v) => !v);
          },
          children: [
            variant === "pill" ? active ? `${label}: ${current?.label ?? value}` : label : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StableLabel, { labels: [label], current: label }),
            variant === "header" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s-col-filter-dot", "aria-label": active ? "\uD544\uD130 \uCF1C\uC9D0" : void 0 }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "caret-down", size: 12 })
          ]
        }
      ),
      open && pos && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Box, { ref: menuRef, className: "s-col-menu", role: "listbox", "aria-label": `${label} \uD544\uD130`, left: pos.left, top: pos.top, children: [{ value: ALL, label: "\uC804\uCCB4" }, ...options].map((o) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": value === o.value,
          className: value === o.value ? "is-on" : "",
          onClick: () => pick(o.value),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s-col-menu-radio" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s-col-menu-label", children: o.label }),
            o.count !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s-col-menu-count", children: o.count })
          ]
        },
        o.value
      )) })
    ] });
  }
  function CycleFilter({
    label,
    value,
    options,
    onChange,
    variant = "header"
  }) {
    const steps = [ALL, ...options.map((o) => o.value)];
    const active = value !== ALL;
    const currentLabel = options.find((o) => o.value === value)?.label ?? label;
    const next = steps[(steps.indexOf(value) + 1) % steps.length];
    const nextLabel = options.find((o) => o.value === next)?.label ?? "\uC804\uCCB4";
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        className: `s-col-filter is-${variant}${active ? " is-active" : ""}`,
        title: `${label}: \uB204\uB974\uBA74 ${nextLabel}`,
        "aria-label": `${label} \uD544\uD130, \uC9C0\uAE08 ${active ? currentLabel : "\uC804\uCCB4"}. \uB204\uB974\uBA74 ${nextLabel}`,
        onClick: (e) => {
          e.stopPropagation();
          onChange(next);
        },
        children: [
          variant === "pill" ? active ? `${label}: ${currentLabel}` : label : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StableLabel, { labels: [label, ...options.map((o) => o.label)], current: currentLabel }),
          variant === "header" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "s-col-filter-dot" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "arrows-clockwise" })
        ]
      }
    );
  }
  function SortHeader({
    label,
    dir,
    onChange,
    variant = "header"
  }) {
    const next = dir === "desc" ? "asc" : "desc";
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        type: "button",
        className: `s-col-filter is-${variant} is-sort`,
        title: dir === "desc" ? "\uCD5C\uC2E0\uC21C - \uB204\uB974\uBA74 \uC624\uB798\uB41C\uC21C" : "\uC624\uB798\uB41C\uC21C - \uB204\uB974\uBA74 \uCD5C\uC2E0\uC21C",
        onClick: (e) => {
          e.stopPropagation();
          onChange(next);
        },
        children: [
          variant === "pill" ? dir === "desc" ? "\uCD5C\uC2E0\uC21C" : "\uC624\uB798\uB41C\uC21C" : label,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: dir === "desc" ? "arrow-down" : "arrow-up" })
        ]
      }
    );
  }
  function ResetFiltersButton({ visible, onClick }) {
    if (!visible) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "s-filter-reset", onClick, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "arrow-counter-clockwise", size: 12 }),
      "\uD544\uD130 \uCD08\uAE30\uD654"
    ] });
  }
  function facetFilter(items, values, matchers, extra) {
    const keys = Object.keys(matchers);
    const pass = (item, skip) => keys.every((k) => k === skip || values[k] === ALL || matchers[k](item, values[k])) && (!extra || extra(item));
    return {
      filtered: items.filter((i) => pass(i)),
      count: (key, value) => items.filter((i) => pass(i, key) && matchers[key](i, value)).length
    };
  }

  // src/components/admin/ui/display.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime());
  function StatusDot(props) {
    const [style, { color, strong, children, ...rest }] = pickLayout(props);
    if (children === void 0) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-dot", style: { ...style, background: color }, ...rest });
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: cx("s-status", strong && "is-strong"), style, ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-dot", style: { background: color } }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { color }, children })
    ] });
  }
  var TONES = {
    danger: { background: "var(--c-danger-bg)", color: "var(--c-danger)" },
    success: { background: "var(--c-success-bg)", color: "var(--c-success)" },
    warning: { background: "var(--c-warning-bg)", color: "var(--c-warning)" },
    info: { background: "var(--c-info-bg)", color: "var(--c-info)" },
    violet: { background: "var(--c-violet-bg)", color: "var(--c-violet)" },
    neutral: { background: "var(--c-neutral-bg)", color: "var(--c-neutral)" },
    accent: { background: "var(--c-accent-bg)", color: "var(--c-accent)" },
    plain: { background: "var(--c-plain-bg)", color: "var(--fg1)" }
  };
  function Badge(props) {
    const [style, { tone = "neutral", size = "md", pill, color, bgColor, className, ...rest }] = pickLayout(props);
    const colors = color || bgColor ? { background: bgColor, color } : TONES[tone];
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: cx("s-badge", size === "sm" && "is-sm", pill && "is-pill", className), style: { ...colors, ...style }, ...rest });
  }
  function Field({ label, value, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "s-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-field-label", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-field-value", children: (children ?? value) || "-" })
    ] });
  }
  function FormField({ label, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "s-form-field", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-label", children: label }),
      children
    ] });
  }
  function Divider(props) {
    const [style] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "s-divider", style });
  }
  function SectionTitle({ children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "s-section-title", children });
  }
  function boxLike(props) {
    const { flow, cols, ...p } = props;
    const [own, rest] = splitProps(p);
    const s = toStyle(own);
    if (flow) {
      s.display = "flex";
      s.flexDirection = flow;
    }
    if (cols) {
      s.display = "grid";
      s.gridTemplateColumns = cols;
    }
    return [Object.keys(s).length ? s : void 0, rest];
  }
  function Card(props) {
    const { clickable, ...p } = props;
    const [style, { padding = "md", className, ...rest }] = boxLike(p);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: cx("s-card", `is-pad-${padding}`, clickable && "is-clickable", className), style, ...rest });
  }
  function CardHead(props) {
    const [style, { title, children }] = boxLike(props);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: cx("s-card-head", !!children && "is-split"), style, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-card-title", children: title }),
      children
    ] });
  }
  function Callout(props) {
    const [style, { tone = "info", icon, className, children, ...rest }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: cx("s-callout", `is-${tone}`, className), style, ...rest, children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, { name: icon, size: 16, shrink: 0 }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "s-callout-body", children })
    ] });
  }
  function EmptyState(props) {
    const [style, { compact, children }] = pickLayout(props);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: cx("s-empty", compact && "is-compact"), style, children });
  }
  function TableStateRow({ colSpan, loading, error, children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("tr", { className: "s-state-row", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("td", { colSpan, children: loading ? "\uBD88\uB7EC\uC624\uB294 \uC911..." : error ?? children }) });
  }
  function MetricGrid(props) {
    const [style, { className, ...rest }] = boxLike(props);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: cx("s-metrics", className), style, ...rest });
  }
  function cardFilter(f) {
    if (!f) return { active: false };
    if ("reset" in f) return { active: !f.filtering, onClick: f.reset };
    const active = f.current === f.value;
    return { active, onClick: () => f.onChange(active ? ALL : f.value) };
  }
  function MetricCard({ label, value, sub, bg, filter }) {
    const body = /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-metric-label", children: label }),
      sub === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-metric-value", children: value }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "s-metric-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-metric-value", children: value }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-metric-sub", children: sub })
      ] })
    ] });
    if (!filter) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "s-metric", style: { backgroundColor: bg }, children: body });
    const { active, onClick } = cardFilter(filter);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: cx("s-metric", "s-stat-click", active && "is-active"), style: { backgroundColor: bg }, "aria-pressed": active, onClick, children: body });
  }
  function StatCard({ label, value, unit = "\uBA85", pink, mobile, filter, disabled, ...rest }) {
    const { active, onClick } = cardFilter(filter);
    const on = !!onClick && !disabled;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "button",
      {
        type: "button",
        className: cx(mobile ? "s-mobile-stat" : "s-card s-student-card", on && "s-stat-click", pink && "is-pink", active && "is-active"),
        disabled: !on,
        "aria-pressed": active,
        onClick,
        ...rest,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-stat-label", children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { className: "s-stat-value", children: [
            value,
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("small", { children: unit })
          ] })
        ]
      }
    );
  }
  function TableToolbar({ className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: cx("s-table-toolbar", className), ...rest });
  }
  function ToolbarSpacer() {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "s-spacer" });
  }
  function ToolbarCount({ children, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "s-toolbar-count", ...rest, children });
  }

  // src/components/admin/ui/modal.tsx
  var import_react2 = __toESM(require_react());
  var import_jsx_runtime5 = __toESM(require_jsx_runtime());
  var UNSAVED = "\uC800\uC7A5\uD558\uC9C0 \uC54A\uC740 \uBCC0\uACBD\uC0AC\uD56D\uC774 \uC788\uC2B5\uB2C8\uB2E4. \uB2EB\uC73C\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?";
  function useSafeClose(onClose, unsaved, busy) {
    return (0, import_react2.useCallback)(() => {
      if (busy) return;
      if (unsaved && !window.confirm(typeof unsaved === "string" ? unsaved : UNSAVED)) return;
      onClose();
    }, [onClose, unsaved, busy]);
  }
  function useOverlay({ onClose, unsaved, busy, closeOnEsc = true, lockScroll }) {
    const close = useSafeClose(onClose, unsaved, busy);
    (0, import_react2.useEffect)(() => {
      if (!closeOnEsc) return;
      const onKey = (e) => {
        if (e.key === "Escape" && !e.defaultPrevented) close();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [close, closeOnEsc]);
    (0, import_react2.useEffect)(() => {
      if (!lockScroll) return;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }, [lockScroll]);
    return close;
  }
  function Modal({ title, label, titleExtra, onClose, busy, unsaved, closeOnEsc, lockScroll, children, ev, width = 560, height = "auto", headSize = "md", padding = "md", split, tabs, footer, bodyRef, plainX, dimWhenBusy, flow, edge }) {
    const close = useOverlay({ onClose, unsaved, busy, closeOnEsc, lockScroll });
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: cx("s-overlay", edge && "is-edge"), onClick: (e) => {
      if (e.target === e.currentTarget) close();
    }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": label ?? (typeof title === "string" ? title : void 0),
        "data-ev": ev,
        className: cx("s-modal", (height === "tall" || split) && "is-tall"),
        style: { maxWidth: width },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: cx("s-modal-head", headSize === "lg" && "is-lg"), children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "s-modal-title", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: title }),
              titleExtra
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconButton, { icon: "x", iconSize: 20, onClick: plainX ? onClose : close, "aria-label": "\uB2EB\uAE30", disabled: busy })
          ] }),
          tabs,
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { ref: bodyRef, className: cx("s-modal-body", split && "is-split", padding === "sm" && "is-sm", busy && dimWhenBusy && "is-busy", flow && "is-flow"), children }),
          footer && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "s-modal-foot", children: footer })
        ]
      }
    ) });
  }
  function Drawer({ title, label, titleExtra, onClose, busy, unsaved, closeOnEsc, lockScroll, children, ev, width = 520, top, tabs, footer, padding = "md" }) {
    const close = useOverlay({ onClose, unsaved, busy, closeOnEsc, lockScroll });
    const ref = (0, import_react2.useRef)(null);
    (0, import_react2.useEffect)(() => {
      const onDown = (e) => {
        if (e.target?.closest?.("[data-keep-overlay]")) return;
        if (ref.current && !ref.current.contains(e.target)) close();
      };
      document.addEventListener("mousedown", onDown);
      return () => document.removeEventListener("mousedown", onDown);
    }, [close]);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: cx("s-overlay", "is-drawer", top && "is-top"), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { ref, role: "dialog", "aria-modal": "true", "aria-label": label ?? (typeof title === "string" ? title : void 0), "data-ev": ev, className: "s-drawer", style: { width }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "s-modal-head is-drawer", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "s-modal-title", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: title }),
          titleExtra
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconButton, { icon: "x", iconSize: 20, onClick: close, "aria-label": "\uB2EB\uAE30", disabled: busy })
      ] }),
      tabs,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: cx("s-drawer-body", padding === "list" && "is-list"), children }),
      footer && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "s-modal-foot is-drawer", children: footer })
    ] }) });
  }

  // src/components/admin/ui/pagination.tsx
  var import_jsx_runtime6 = __toESM(require_jsx_runtime());
  function PerPageToggle({
    value,
    onChange
  }) {
    const opts = [20, 50, 100];
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      "button",
      {
        className: "s-perpage-toggle",
        onClick: () => onChange(opts[(opts.indexOf(value) + 1) % opts.length]),
        title: "\uD074\uB9AD\uD558\uC5EC \uAC74\uC218 \uBCC0\uACBD",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "rows", size: 14 }),
          value,
          "\uAC74"
        ]
      }
    );
  }
  function Pagination({
    page,
    totalPages,
    onPageChange
  }) {
    if (totalPages <= 1) return null;
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("dots");
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
      if (page < totalPages - 2) pages.push("dots");
      pages.push(totalPages);
    }
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "s-pager", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "s-pg-arrow", disabled: page === 1, onClick: () => onPageChange(page - 1), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "caret-left", size: 14 }) }),
      pages.map(
        (p, idx) => p === "dots" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Text, { className: "s-pg", cursor: "default", tone: "muted", children: "..." }, `dots-${idx}`) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: `s-pg${p === page ? " is-active" : ""}`, onClick: () => onPageChange(p), children: p }, p)
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { className: "s-pg-arrow", disabled: page === totalPages, onClick: () => onPageChange(page + 1), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { name: "caret-right", size: 14 }) })
    ] });
  }
  return __toCommonJS(index_exports);
})();
