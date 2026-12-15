"use client";
// 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다

// 관리자 공통 요소 - 상태 점·배지·이름표+값·구분선·카드·안내 상자·표 안내 줄·통계 카드·표 툴바
import type { ComponentProps, CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx, Icon } from "./controls";
import { ALL } from "./filter-bar";
import { pickLayout, splitProps, toStyle, type FlowProps, type LayoutProps } from "./props";

// ─── 상태 점 ─────────────────────────────────────────

/** 점 + 글자. 색은 STATUS_COLORS 같은 상태표에서 가져온다. 글자 없이 쓰면 점만 */
export function StatusDot(props: Omit<HTMLAttributes<HTMLSpanElement>, "color" | "style"> & LayoutProps & {
  color: string;
  /** 제목 옆처럼 조금 크게 */
  strong?: boolean;
}) {
  const [style, { color, strong, children, ...rest }] = pickLayout(props);
  if (children === undefined) return <span className="s-dot" style={{ ...style, background: color }} {...rest} />;
  return (
    <span className={cx("s-status", strong && "is-strong")} style={style} {...rest}>
      <span className="s-dot" style={{ background: color }} />
      <span style={{ color }}>{children}</span>
    </span>
  );
}

// ─── 배지 ────────────────────────────────────────────

export type BadgeTone = "danger" | "success" | "warning" | "info" | "violet" | "neutral" | "accent" | "plain";

const TONES: Record<BadgeTone, CSSProperties> = {
  danger: { background: "var(--c-danger-bg)", color: "var(--c-danger)" },
  success: { background: "var(--c-success-bg)", color: "var(--c-success)" },
  warning: { background: "var(--c-warning-bg)", color: "var(--c-warning)" },
  info: { background: "var(--c-info-bg)", color: "var(--c-info)" },
  violet: { background: "var(--c-violet-bg)", color: "var(--c-violet)" },
  neutral: { background: "var(--c-neutral-bg)", color: "var(--c-neutral)" },
  accent: { background: "var(--c-accent-bg)", color: "var(--c-accent)" },
  plain: { background: "var(--c-plain-bg)", color: "var(--fg1)" },
};

type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, "style"> & LayoutProps & { size?: "sm" | "md"; pill?: boolean };

/** 이름표. sm 은 작은 글씨(모바일 카드·이름 옆) */
export function Badge(props: BadgeProps & {
  tone?: BadgeTone;
  /** 데이터로 정해지는 색(분류·상태 배지) - 주면 tone 대신 */
  color?: string;
  bgColor?: string;
}) {
  const [style, { tone = "neutral", size = "md", pill, color, bgColor, className, ...rest }] = pickLayout(props);
  const colors = color || bgColor ? { background: bgColor, color } : TONES[tone];
  return <span className={cx("s-badge", size === "sm" && "is-sm", pill && "is-pill", className)} style={{ ...colors, ...style }} {...rest} />;
}


// ─── 이름표 + 값, 구분선, 묶음 제목 ──────────────────

export function Field({ label, value, children }: { label: ReactNode; value?: ReactNode; children?: ReactNode }) {
  return (
    <div className="s-field">
      <span className="s-field-label">{label}</span>
      <span className="s-field-value">{(children ?? value) || "-"}</span>
    </div>
  );
}

/** 입력칸 위 이름표 */
export function FormField({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="s-form-field">
      <span className="s-label">{label}</span>
      {children}
    </div>
  );
}

export function Divider(props: LayoutProps) {
  const [style] = pickLayout(props);
  return <div className="s-divider" style={style} />;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <div className="s-section-title">{children}</div>;
}

// ─── 카드 ────────────────────────────────────────────

/** 안 배치까지 정할 수 있는 속성 (색·안쪽 여백·둥글기 없음) - flow 로 flex 방향, cols 로 그리드 */
export type BoxLike = LayoutProps & FlowProps & {
  flow?: "row" | "column"; cols?: string; overflow?: "hidden" | "auto" | "visible"; textAlign?: "left" | "center" | "right";
};
function boxLike<T extends BoxLike>(props: T): [CSSProperties | undefined, Omit<T, keyof BoxLike>] {
  const { flow, cols, ...p } = props;
  const [own, rest] = splitProps(p);
  const s = toStyle(own);
  if (flow) { s.display = "flex"; s.flexDirection = flow; }
  if (cols) { s.display = "grid"; s.gridTemplateColumns = cols; }
  return [Object.keys(s).length ? s : undefined, rest as Omit<T, keyof BoxLike>];
}

export function Card(props: Omit<HTMLAttributes<HTMLDivElement>, "style"> & BoxLike & {
  /** none 표를 담을 때 · sm 12/16 · md 20(기본) · lg 20/24 · empty 안내 글만 있을 때 */
  padding?: "none" | "sm" | "md" | "lg" | "empty";
  clickable?: boolean;
}) {
  const { clickable, ...p } = props;
  const [style, { padding = "md", className, ...rest }] = boxLike(p);
  return <div className={cx("s-card", `is-pad-${padding}`, clickable && "is-clickable", className)} style={style} {...rest} />;
}

export function CardHead(props: { title: ReactNode; children?: ReactNode } & BoxLike) {
  const [style, { title, children }] = boxLike(props);
  return (
    <div className={cx("s-card-head", !!children && "is-split")} style={style}>
      <span className="s-card-title">{title}</span>
      {children}
    </div>
  );
}

// ─── 안내 상자 ───────────────────────────────────────

export function Callout(props: Omit<HTMLAttributes<HTMLDivElement>, "style"> & LayoutProps & {
  tone?: "info" | "warning" | "danger" | "neutral";
  icon?: string;
}) {
  const [style, { tone = "info", icon, className, children, ...rest }] = pickLayout(props);
  return (
    <div className={cx("s-callout", `is-${tone}`, className)} style={style} {...rest}>
      {icon && <Icon name={icon} size={16} shrink={0} />}
      <div className="s-callout-body">{children}</div>
    </div>
  );
}

/** 카드·칸 가운데 안내 글 (불러오는 중, 없음) */
export function EmptyState(props: { compact?: boolean; children: ReactNode } & LayoutProps) {
  const [style, { compact, children }] = pickLayout(props);
  return <div className={cx("s-empty", compact && "is-compact")} style={style}>{children}</div>;
}

/** 표 안내 줄 - 불러오는 중 / 오류 / 빈 목록 */
export function TableStateRow({ colSpan, loading, error, children }: { colSpan: number; loading?: boolean; error?: ReactNode; children?: ReactNode }) {
  return (
    <tr className="s-state-row">
      <td colSpan={colSpan}>{loading ? "불러오는 중..." : error ?? children}</td>
    </tr>
  );
}

// ─── 화면 덩어리 ─────────────────────────────────────

export function MetricGrid(props: Omit<HTMLAttributes<HTMLDivElement>, "style"> & BoxLike) {
  const [style, { className, ...rest }] = boxLike(props);
  return <div className={cx("s-metrics", className)} style={style} {...rest} />;
}

/**
 * 누르는 필터 카드 규칙 - 카드에 filter 를 주면 부품이 강조·토글을 맡는다. 페이지는 값과 바꾸는 함수만 넘긴다
 * - 값 카드 { value, current, onChange }: 누르면 그 값으로 거르고 강조, 같은 카드를 다시 누르면 해제("all")
 *   '전체' 카드는 value "all" - 누르면 해제, 해제 상태일 때 강조
 * - 여러 조건을 한꺼번에 푸는 '전체' 카드 { reset, filtering }: 누르면 reset, 걸린 조건이 없을 때 강조
 */
export type CardFilter =
  | { value: string; current: string; onChange: (value: string) => void }
  | { reset: () => void; filtering: boolean };


function cardFilter(f?: CardFilter): { active: boolean; onClick?: () => void } {
  if (!f) return { active: false };
  if ("reset" in f) return { active: !f.filtering, onClick: f.reset };
  const active = f.current === f.value;
  return { active, onClick: () => f.onChange(active ? ALL : f.value) };
}

/** 큰 숫자 카드 (첫 화면·목록 위 요약). filter 가 있으면 누르는 필터 카드 */
export function MetricCard({ label, value, sub, bg, filter }: {
  label: ReactNode; value: ReactNode; sub?: ReactNode; bg: string; filter?: CardFilter;
}) {
  const body = (
    <>
      <span className="s-metric-label">{label}</span>
      {sub === undefined ? (
        <span className="s-metric-value">{value}</span>
      ) : (
        <span className="s-metric-row">
          <span className="s-metric-value">{value}</span>
          <span className="s-metric-sub">{sub}</span>
        </span>
      )}
    </>
  );
  if (!filter) return <div className="s-metric" style={{ backgroundColor: bg }}>{body}</div>;
  const { active, onClick } = cardFilter(filter);
  return (
    <button type="button" className={cx("s-metric", "s-stat-click", active && "is-active")} style={{ backgroundColor: bg }} aria-pressed={active} onClick={onClick}>
      {body}
    </button>
  );
}

/** 작은 숫자 카드 (목록 위 분류별 수). filter 가 있으면 누르는 필터 카드. 모바일 줄은 mobile */
export function StatCard({ label, value, unit = "명", pink, mobile, filter, disabled, ...rest }: {
  label: ReactNode; value: ReactNode; unit?: string; pink?: boolean; mobile?: boolean; filter?: CardFilter; disabled?: boolean;
} & { [key: `data-${string}`]: string | undefined }) {
  const { active, onClick } = cardFilter(filter);
  const on = !!onClick && !disabled;
  return (
    <button
      type="button"
      className={cx(mobile ? "s-mobile-stat" : "s-card s-student-card", on && "s-stat-click", pink && "is-pink", active && "is-active")}
      disabled={!on}
      aria-pressed={active}
      onClick={onClick}
      {...rest}
    >
      <span className="s-stat-label">{label}</span>
      <span className="s-stat-value">{value}<small>{unit}</small></span>
    </button>
  );
}

/** 표 위 도구 줄 - 왼쪽 건수·요약, ToolbarSpacer 뒤로 버튼·검색 */
export function TableToolbar({ className, ...rest }: Omit<HTMLAttributes<HTMLDivElement>, "style">) {
  return <div className={cx("s-table-toolbar", className)} {...rest} />;
}

export function ToolbarSpacer() {
  return <div className="s-spacer" />;
}

export function ToolbarCount({ children, ...rest }: ComponentProps<"span">) {
  return <span className="s-toolbar-count" {...rest}>{children}</span>;
}
