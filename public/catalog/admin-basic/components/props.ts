// 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다
// 관리자 배치·글자 속성 - 속성 하나 = CSS 속성 하나. 값은 토큰 단계로만 받는다
// 간격 Space → var(--s-N), 글자 TextSize → var(--t-…), 색 Tone → var(--fg…/--c-…). 준 속성만 style 에 넣는다
import type { CSSProperties } from "react";

// ─── 토큰 단계 ───────────────────────────────────────

/** 간격 단계 - 숫자가 px (admin-tokens.css --s-N) */
export type Space = 0 | 2 | 4 | 6 | 8 | 10 | 12 | 16 | 20 | 24 | 28 | 32 | 40 | 48;
/** 바깥 여백만 - 앞 요소 쪽으로 당길 때 음수 단계 */
export type Pull = -2 | -4 | -6 | -8 | -10 | -12 | -16;
const sp = (v: Space | Pull | "auto" | undefined) =>
  v === undefined ? undefined : v === "auto" ? "auto" : v === 0 ? 0 : v < 0 ? `calc(var(--s-${-v}) * -1)` : `var(--s-${v})`;

/** 바깥 여백 - [세로, 가로] 또는 [위, 가로, 아래] 처럼 CSS 순서로 여러 값을 줄 수 있다 */
type SpaceSeq = Space | "auto" | readonly (Space | "auto")[];
const spSeq = (v: SpaceSeq | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v.map((x) => sp(x) ?? 0).join(" ") : sp(v as Space | "auto"));

/** 글자색 단계 */
export type Tone =
  | "default" | "secondary" | "muted" | "disabled" | "inherit" | "white"
  | "danger" | "success" | "warning" | "info" | "violet" | "neutral" | "accent" | "border" | "brand" | "on-brand";
const TONE: Record<Tone, string> = {
  default: "var(--fg1)", secondary: "var(--fg2)", muted: "var(--fg3)", disabled: "var(--fg-disabled)", inherit: "inherit", white: "var(--c-white)",
  danger: "var(--c-danger)", success: "var(--c-success)", warning: "var(--c-warning)", info: "var(--c-info)",
  violet: "var(--c-violet)", neutral: "var(--c-neutral)", accent: "var(--c-accent)", border: "var(--border-default)",
  brand: "var(--color-brand)", "on-brand": "var(--fg-on-brand)",
};

/** 바탕 단계. danger 등 의미 색은 연한 바탕(--c-…-bg) */
export type Surface =
  | "page" | "canvas" | "panel" | "hover" | "active" | "transparent" | "border" | "subtle"
  | "danger" | "success" | "warning" | "info" | "violet" | "neutral" | "accent"
  /** 진한 바탕 - 점·작은 막대·강조 상자 */
  | "brand" | "accent-solid" | "danger-solid" | "info-solid" | "warning-solid" | "strong" | "ink" | "tip";
const SURFACE: Record<Surface, string> = {
  page: "var(--bg-page)", canvas: "var(--bg-canvas)", panel: "var(--bg-panel)", hover: "var(--bg-hover)", active: "var(--bg-active)",
  transparent: "transparent", border: "var(--border-default)", subtle: "var(--border-subtle)",
  danger: "var(--c-danger-bg)", success: "var(--c-success-bg)", warning: "var(--c-warning-bg)", info: "var(--c-info-bg)",
  violet: "var(--c-violet-bg)", neutral: "var(--c-neutral-bg)", accent: "var(--c-accent-bg)",
  brand: "var(--color-brand)", "accent-solid": "var(--c-accent)", "danger-solid": "var(--c-danger)", "info-solid": "var(--c-info)",
  "warning-solid": "var(--c-warning)", strong: "var(--border-strong)", ink: "var(--black-80)", tip: "var(--c-chart-tip)",
};

export type Radius = "sm" | "md" | "lg" | "xl" | "full";
/** 테두리 색 단계 - 굵기 1px. 굵게는 borderWidth */
export type Line = "default" | "subtle" | "strong" | "secondary" | "chart" | "danger" | "danger-line" | "warning-line" | "success-line" | "info-line" | "accent" | "accent-line";
const LINE: Record<Line, string> = {
  default: "var(--border-default)", subtle: "var(--border-subtle)", strong: "var(--border-strong)", chart: "var(--c-chart-line)",
  danger: "var(--c-danger)", "danger-line": "var(--c-danger-line)", "warning-line": "var(--c-warning-line)", "success-line": "var(--c-success-line)",
  "info-line": "var(--c-info-line)", accent: "var(--c-accent)", "accent-line": "var(--c-accent-line)", secondary: "var(--fg2)",
};
const line = (v: Line | undefined, w = 1, dashed?: boolean) => (v ? `${w}px ${dashed ? "dashed" : "solid"} ${LINE[v]}` : undefined);

export type TextSize = "h1" | "h2" | "h3" | "body" | "sub" | "caption" | "micro";
/** strong 600 · bold 700(단계 토큰 없음 - 굵기만 덧씌움) */
export type Weight = "regular" | "medium" | "strong" | "bold";
export type FontSize = 11 | 12 | 13 | 14 | 16 | 18 | 20 | 24;

// ─── 공통 속성 ───────────────────────────────────────

/** 놓이는 자리 - 바깥 여백·크기·flex 자식·위치 */
export interface LayoutProps {
  m?: SpaceSeq; mt?: Space | Pull | "auto"; mb?: Space | Pull | "auto"; ml?: Space | Pull | "auto"; mr?: Space | Pull | "auto";
  /** 너비 - 숫자는 px. 표 칸·그림처럼 내용이 정하는 크기 */
  w?: number | string; minW?: number | string; maxW?: number | string;
  h?: number | string; minH?: number | string; maxH?: number | string;
  flex?: number | string; grow?: number; shrink?: number; basis?: number | string;
  self?: "start" | "center" | "end" | "stretch" | "baseline";
  /** 그리드 칸 차지 - "1 / -1" 등 */
  gridCol?: string;
  position?: "relative" | "absolute" | "fixed" | "sticky";
  top?: number | string; right?: number | string; bottom?: number | string; left?: number | string; inset?: number | string;
  z?: number;
}

/** 안쪽 배치 - flex·grid 를 쓰는 묶음 */
export interface FlowProps {
  gap?: Space; rowGap?: Space; colGap?: Space;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around";
  wrap?: boolean;
}

/** 상자 - 안쪽 여백·바탕·둥글기·테두리·넘침 */
export interface SurfaceProps {
  p?: SpaceSeq; px?: Space; py?: Space; pt?: Space; pb?: Space; pl?: Space; pr?: Space;
  bg?: Surface;
  /** 데이터로 정해지는 바탕색(상태표·차트 색) - 토큰 단계로 되면 bg 를 쓴다 */
  bgColor?: string;
  radius?: Radius;
  border?: Line; borderTop?: Line; borderBottom?: Line; borderLeft?: Line; borderRight?: Line;
  /** 테두리 굵기(px) - 기본 1 */
  borderWidth?: 1 | 2;
  overflow?: "hidden" | "auto" | "visible"; overflowX?: "hidden" | "auto" | "visible"; overflowY?: "hidden" | "auto" | "visible";
  /** 안쪽 스크롤이 바깥으로 번지지 않게 */
  contain?: boolean;
  clickable?: boolean;
  /** 흐리게 (불투명도 0.5) */
  dim?: boolean;
  /** 안쪽 테두리 1px (크기를 바꾸지 않는 테두리) */
  ring?: Line;
  /** 그림 채우기 */
  fit?: "cover" | "contain";
  /** 가로세로 비 - "4 / 3" */
  ratio?: string;
  /** 목록 점 없애기 */
  listNone?: boolean;
  /** 표 칸 너비를 고정 (table-layout: fixed) */
  fixedTable?: boolean;
  /** 표 칸 세로 정렬 */
  valign?: "top" | "middle" | "bottom";
  /** 마우스를 통과시킨다 */
  noEvents?: boolean;
  /** 자기 크기만큼 옮겨 기준점에 맞춘다 - center 가로 가운데 · above 가로 가운데+위로 · middle 가로세로 가운데 (말풍선·팝오버·토스트) */
  anchor?: "center" | "above" | "middle";
  /** 점선 테두리 (border·borderTop 등과 함께) */
  dashed?: boolean;
  /** 브라우저 기본 모양 없애기 - 테두리 0·바탕 없음·안쪽 여백 0 (button·fieldset) */
  bare?: boolean;
  /** 그림자 단계 - sm 토스트 · md 팝오버 · lg 떠 있는 메뉴 (--shadow-*) */
  shadow?: "sm" | "md" | "lg";
  /** 마우스를 올리면 바뀌는 바탕 (바탕 전환 0.15s) */
  hoverBg?: Surface;
  /** 너비가 바뀔 때 움직임 - 막대가 차오르는 모양. ease 0.6s · snap 300ms · spring 0.8s */
  animateWidth?: "ease" | "snap" | "spring";
  /** 마우스 모양 - 누를 수 있으면 clickable */
  cursor?: "default" | "zoom-in" | "zoom-out";
  /** 그림에서 보일 자리 - "50% 15%" (얼굴 위쪽) */
  fitPos?: string;
}

/** 글자 - 글자 단계·색·정렬·줄바꿈 */
export interface TextProps {
  /** 글자 단계 (--t-…). weight 와 함께 --t-sub-strong 처럼 고른다 */
  size?: TextSize;
  /** size 가 있으면 단계 안의 굵기, 없으면 굵기만 바꾼다 */
  weight?: Weight;
  /** 글자 크기만 (--fs-N) */
  fs?: FontSize;
  tone?: Tone;
  /** 데이터로 정해지는 글자색(상태표 색) - 토큰 단계로 되면 tone 을 쓴다 */
  color?: string;
  textAlign?: "left" | "center" | "right";
  /** nowrap 한 줄 · pre 줄바꿈 유지(pre-wrap) · pre-line · normal */
  ws?: "nowrap" | "pre" | "pre-line" | "normal";
  /** 넘치면 … */
  truncate?: boolean;
  /** n 줄까지 보이고 넘치면 … */
  clamp?: number;
  /** 긴 낱말도 줄을 나눈다 */
  breakWord?: boolean;
  /** 낱말 나누기 - keep-all 한글 낱말 단위 · break-all 아무 곳 · break-word 긴 낱말만 */
  wordBreak?: "keep-all" | "break-all" | "break-word";
  /** 넘치면 … (줄바꿈은 그대로 - 한 줄로 묶으려면 truncate) */
  ellipsis?: boolean;
  /** 줄 높이 snug 1.4 (두 줄 이름·메일 등, --lh-snug) */
  leading?: "snug";
  tabular?: boolean;
  underline?: boolean;
  /** 밑줄 없는 링크 */
  noDecoration?: boolean;
}

const ALIGN = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch", baseline: "baseline" } as const;
const JUSTIFY = { start: "flex-start", center: "center", end: "flex-end", between: "space-between", around: "space-around" } as const;
const WEIGHT = { regular: 400, medium: 500, strong: 600, bold: 700 } as const;
const ANCHOR = { center: "translateX(-50%)", above: "translate(-50%, -100%)", middle: "translate(-50%, -50%)" } as const;
const WIDTH_MOTION = { ease: "width 0.6s ease", snap: "width 300ms var(--ease-snap)", spring: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)" } as const;
const WS = { nowrap: "nowrap", pre: "pre-wrap", "pre-line": "pre-line", normal: "normal" } as const;

export type AllProps = LayoutProps & FlowProps & SurfaceProps & TextProps;
const KEYS: (keyof AllProps)[] = [
  "m", "mt", "mb", "ml", "mr", "w", "minW", "maxW", "h", "minH", "maxH", "flex", "grow", "shrink", "basis", "self", "gridCol",
  "position", "top", "right", "bottom", "left", "inset", "z",
  "gap", "rowGap", "colGap", "align", "justify", "wrap",
  "p", "px", "py", "pt", "pb", "pl", "pr", "bg", "bgColor", "radius", "border", "borderTop", "borderBottom", "borderLeft", "borderRight", "borderWidth",
  "overflow", "overflowX", "overflowY", "contain", "clickable", "dim", "ring", "fit", "ratio", "listNone", "fixedTable", "valign", "noEvents", "anchor",
  "dashed", "bare", "shadow", "hoverBg", "animateWidth", "cursor", "fitPos",
  "size", "weight", "fs", "tone", "color", "textAlign", "ws", "truncate", "clamp", "breakWord", "wordBreak", "ellipsis", "leading", "tabular", "underline", "noDecoration",
];

/** 속성을 style 로. 준 것만 넣는다 */
export function toStyle(p: AllProps): CSSProperties {
  const s: CSSProperties = {
    margin: spSeq(p.m), marginTop: sp(p.mt), marginBottom: sp(p.mb), marginLeft: sp(p.ml), marginRight: sp(p.mr),
    width: p.w, minWidth: p.minW, maxWidth: p.maxW, height: p.h, minHeight: p.minH, maxHeight: p.maxH,
    flex: p.flex, flexGrow: p.grow, flexShrink: p.shrink, flexBasis: p.basis, alignSelf: p.self && ALIGN[p.self], gridColumn: p.gridCol,
    position: p.position, top: p.top, right: p.right, bottom: p.bottom, left: p.left, inset: p.inset, zIndex: p.z,
    gap: sp(p.gap), rowGap: sp(p.rowGap), columnGap: sp(p.colGap),
    alignItems: p.align && ALIGN[p.align], justifyContent: p.justify && JUSTIFY[p.justify], flexWrap: p.wrap ? "wrap" : undefined,
    padding: p.bare && p.p === undefined ? 0 : spSeq(p.p), paddingTop: sp(p.pt ?? p.py), paddingBottom: sp(p.pb ?? p.py), paddingLeft: sp(p.pl ?? p.px), paddingRight: sp(p.pr ?? p.px),
    background: p.bgColor ?? (p.bg ? SURFACE[p.bg] : p.bare ? "none" : undefined), borderRadius: p.radius && `var(--radius-${p.radius})`,
    border: line(p.border, p.borderWidth, p.dashed) ?? (p.bare ? 0 : undefined), borderTop: line(p.borderTop, p.borderWidth, p.dashed), borderBottom: line(p.borderBottom, p.borderWidth, p.dashed),
    borderLeft: line(p.borderLeft, p.borderWidth, p.dashed), borderRight: line(p.borderRight, p.borderWidth, p.dashed),
    overflow: p.truncate || p.ellipsis ? "hidden" : p.overflow, overflowX: p.overflowX, overflowY: p.overflowY, overscrollBehavior: p.contain ? "contain" : undefined,
    cursor: p.clickable ? "pointer" : p.cursor, opacity: p.dim ? 0.5 : undefined,
    boxShadow: p.ring ? `inset 0 0 0 1px ${LINE[p.ring]}` : p.shadow && `var(--shadow-${p.shadow})`, objectPosition: p.fitPos,
    transition: p.animateWidth && WIDTH_MOTION[p.animateWidth], objectFit: p.fit, aspectRatio: p.ratio, listStyle: p.listNone ? "none" : undefined,
    tableLayout: p.fixedTable ? "fixed" : undefined, verticalAlign: p.valign, pointerEvents: p.noEvents ? "none" : undefined,
    transform: p.anchor && ANCHOR[p.anchor],
    font: p.size && `var(--t-${p.size}${p.weight === "medium" || p.weight === "strong" ? `-${p.weight}` : ""})`,
    fontWeight: p.weight && (!p.size || p.weight === "bold") ? WEIGHT[p.weight] : undefined, fontSize: p.fs && `var(--fs-${p.fs})`,
    color: p.color ?? (p.tone && TONE[p.tone]), textAlign: p.textAlign,
    whiteSpace: p.truncate ? "nowrap" : p.ws && WS[p.ws], textOverflow: p.truncate || p.ellipsis ? "ellipsis" : undefined,
    wordBreak: p.wordBreak, lineHeight: p.leading && `var(--lh-${p.leading})`,
    overflowWrap: p.breakWord ? "anywhere" : undefined, fontVariantNumeric: p.tabular ? "tabular-nums" : undefined,
    textDecoration: p.underline ? "underline" : p.noDecoration ? "none" : undefined,
  };
  if (p.hoverBg) (s as Record<string, string>)["--hover-bg"] = SURFACE[p.hoverBg];
  if (p.clamp) Object.assign(s, { overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: p.clamp, WebkitBoxOrient: "vertical" });
  for (const k of Object.keys(s) as (keyof CSSProperties)[]) if (s[k] === undefined) delete s[k];
  return s;
}

/** 공통 속성과 나머지(HTML 속성)를 나눈다 */
export function splitProps<T extends object>(props: T): [AllProps, Omit<T, keyof AllProps>] {
  const own: Record<string, unknown> = {}, rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(props)) ((KEYS as string[]).includes(k) ? own : rest)[k] = v;
  return [own as AllProps, rest as Omit<T, keyof AllProps>];
}


const LAYOUT_KEYS: (keyof LayoutProps)[] = ["m", "mt", "mb", "ml", "mr", "w", "minW", "maxW", "h", "minH", "maxH", "flex", "grow", "shrink", "basis", "self", "gridCol", "position", "top", "right", "bottom", "left", "inset", "z"];

/** 놓이는 자리 속성만 떼어 style 로 (공통 요소 Button·Input 등이 쓴다) */
export function pickLayout<T extends object>(props: T): [CSSProperties | undefined, Omit<T, keyof LayoutProps>] {
  const own: Record<string, unknown> = {}, rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(props)) ((LAYOUT_KEYS as string[]).includes(k) ? own : rest)[k] = v;
  const s = toStyle(own as LayoutProps);
  return [Object.keys(s).length ? s : undefined, rest as Omit<T, keyof LayoutProps>];
}
