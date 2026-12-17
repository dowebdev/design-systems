"use client";
// 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다

// 관리자 공통 요소 - 버튼·아이콘·입력. 크기·여백·색은 속성으로만 바꾸고, 놓이는 자리는 LayoutProps(mt·ml·w·shrink 등)로 정한다
import type { ButtonHTMLAttributes, ComponentProps, InputHTMLAttributes, ReactNode, Ref, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { pickLayout, type LayoutProps } from "./props";

export function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

// ─── 아이콘 (Phosphor) ───────────────────────────────

export type IconSize = 12 | 14 | 16 | 20 | 24 | 40;

export function Icon(props: {
  /** Phosphor 이름. "x", "ph-x" 둘 다 된다 */
  name: string;
  /** 안 주면 16. 아이콘 크기를 둘레 CSS 가 정하는 곳(하단 메뉴·머리글 필터)은 비워 둔다 */
  size?: IconSize;
  color?: string;
  spin?: boolean;
  className?: string;
  /** 반 바퀴 돌린 모양 (펼침 화살표) */
  flip?: boolean;
} & LayoutProps & Omit<ComponentProps<"i">, "style" | "className" | "color">) {
  const [layout, { name, size, color, spin, flip, className, ...rest }] = pickLayout(props);
  return (
    <i
      aria-hidden
      className={cx("ph s-icon", name.startsWith("ph-") ? name : `ph-${name}`, className)}
      style={{ fontSize: size && `var(--icon-${size})`, color, ...(spin ? { animation: "spin 1s linear infinite" } : {}), ...(flip ? { transform: "rotate(180deg)" } : {}), ...layout }}
      {...rest}
    />
  );
}

// ─── 버튼 ────────────────────────────────────────────

export type ButtonVariant = "primary" | "outline" | "ghost" | "danger" | "plain";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> & {
  /** primary 검정 · outline 테두리 · ghost 배경 없음 · danger 붉은 테두리 · plain 모양 없는 글자 버튼(글꼴·색은 둘레를 따름) */
  variant?: ButtonVariant;
  /** xs 20 · sm 32 · md 36(기본) · lg 40 - 입력칸·선택칸과 같은 단계 (--h-*) */
  size?: ButtonSize;
  /** 글자색만: danger 붉게, muted 흐리게 */
  tone?: "danger" | "muted";
  icon?: string;
  loading?: boolean;
  block?: boolean;
  underline?: boolean;
  /** 그림 위처럼 뒤가 비치면 안 될 때 */
  solid?: boolean;
  ref?: Ref<HTMLButtonElement>;
} & LayoutProps;

/** 버튼 모양의 링크에 쓸 class - <Link className={buttonClass({ variant: "ghost" })}> */
export function buttonClass({ variant = "outline", size = "md", tone, block, underline, solid, className }: Pick<ButtonProps, "variant" | "size" | "tone" | "block" | "underline" | "solid" | "className">) {
  return cx(
    variant === "plain" ? "s-btn-plain" : `s-btn s-btn-${variant} is-${size}`,
    tone && `is-tone-${tone}`, block && "is-block", underline && "is-underline", solid && "is-solid", className,
  );
}

export function Button(props: ButtonProps) {
  const [layout, { variant, size, tone, icon, loading, block, underline, solid, className, disabled, children, type = "button", ...rest }] = pickLayout(props);
  return (
    <button type={type} style={layout} className={buttonClass({ variant, size, tone, block, underline, solid, className })} disabled={disabled || loading} {...rest}>
      {loading ? <Icon name="circle-notch" size={14} spin /> : icon ? <Icon name={icon} size={size === "xs" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

/** 버튼 모양의 파일 선택 */
export function FileButton({ children, icon, disabled, variant = "outline", size = "sm", ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "style" | "className"> & Pick<ButtonProps, "variant" | "size" | "icon">) {
  return (
    <label className={cx(buttonClass({ variant, size }), "is-file")} aria-disabled={disabled || undefined}>
      {icon && <Icon name={icon} size={16} />}
      {children}
      <input type="file" disabled={disabled} className="s-visually-hidden" {...input} />
    </label>
  );
}

export function IconButton(props: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> & LayoutProps & {
  icon: string;
  iconSize?: IconSize;
  /** xs 20 · sm 24 · md 28(기본) · lg 32 · xl 40(그림 위 닫기) */
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  tone?: "danger" | "success" | "muted" | "overlay";
  dashed?: boolean;
  spin?: boolean;
}) {
  const [layout, { icon, iconSize, size = "md", tone, dashed, className, children, type = "button", spin, ...rest }] = pickLayout(props);
  return (
    <button type={type} style={layout} className={cx("s-icon-btn", `is-${size}`, tone && `is-tone-${tone}`, dashed && "is-dashed", className)} {...rest}>
      <Icon name={icon} size={iconSize ?? (size === "xs" || size === "sm" ? 14 : size === "xl" ? 20 : 16)} spin={spin} />
      {children}
    </button>
  );
}

/** 켜고 끄기 */
export function Toggle({ checked, label, className, ...rest }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style" | "type" | "role"> & { checked: boolean; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} className={cx("s-toggle", checked && "is-on", className)} {...rest}>
      <span className="s-toggle-knob" />
    </button>
  );
}

/** 목록 한 줄·카드를 통째로 누르는 버튼 - 도움말 목록·선택지·목차 */
export function ItemButton(props: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> & LayoutProps & {
  /** card 테두리 카드(기본) · menu 바탕 없는 메뉴 줄(글자와 끝 아이콘 양쪽 정렬) */
  variant?: "card" | "menu";
  /** card 크기 - md(기본) · sm 안쪽 여백·글자 한 단계 작게 */
  size?: "md" | "sm";
  /** card 안 배치 - column 제목 아래 설명(기본) · row 아이콘·글자 한 줄 */
  direction?: "column" | "row";
  /** menu 지금 고른 줄 */
  active?: boolean;
  ref?: Ref<HTMLButtonElement>;
}) {
  const [layout, { variant = "card", size = "md", direction = "column", active, className, type = "button", ...rest }] = pickLayout(props);
  return (
    <button
      type={type}
      style={layout}
      className={cx("s-item-btn", `is-${variant}`, size === "sm" && "is-sm", direction === "row" && "is-row", active && "is-active", className)}
      {...rest}
    />
  );
}

/** 누르는 칩 - 자주 찾는 말·추천 검색어 */
export function Chip(props: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> & LayoutProps & { ref?: Ref<HTMLButtonElement> }) {
  const [layout, { className, type = "button", ...rest }] = pickLayout(props);
  return <button type={type} style={layout} className={cx("s-chip", className)} {...rest} />;
}

/** 글자 버튼 - 뒤로·대화 지우기(muted, 올리면 진하게)·다른 가이드 링크(info, 올리면 밑줄). 아이콘은 children 에 */
export function TextButton(props: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style"> & LayoutProps & {
  tone?: "muted" | "info";
  /** 아이콘과 글자 사이 - 기본 4 */
  gap?: 4 | 6 | 8;
  ref?: Ref<HTMLButtonElement>;
}) {
  const [layout, { tone = "muted", gap, className, type = "button", ...rest }] = pickLayout(props);
  return <button type={type} style={gap ? { ...layout, gap: `var(--s-${gap})` } : layout} className={cx("s-text-btn", `is-${tone}`, className)} {...rest} />;
}

// ─── 입력 ────────────────────────────────────────────

type FieldSize = "sm" | "md" | "lg";
type FieldState = { /** danger 확인 필요(얇은 붉은 테두리) · invalid 잘못된 값(두꺼운 붉은 테두리) · warning 짐작한 값 */ state?: "danger" | "invalid" | "warning" };

export function Input(props: Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "style"> & FieldState & LayoutProps & {
  /** sm 32 · md 36 · lg 40(기본) */
  size?: FieldSize;
  /** 바탕을 한 단계 어둡게(--bg-canvas) - 패널 아래 붙은 입력 줄처럼 흰 바탕과 나눌 때 */
  filled?: boolean;
  ref?: Ref<HTMLInputElement>;
}) {
  const [layout, { size = "lg", state, filled, className, ref, ...rest }] = pickLayout(props);
  return <input ref={ref} style={layout} className={cx("s-input", `is-${size}`, state && `is-${state}`, filled && "is-filled", className)} {...rest} />;
}

/** 범위 슬라이더 - 막대 색은 강조색(--c-accent). 너비는 w */
export function Range(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "style"> & LayoutProps) {
  const [layout, { className, ...rest }] = pickLayout(props);
  return <input type="range" style={layout} className={cx("s-range", className)} {...rest} />;
}

export function Textarea(props: Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "style"> & LayoutProps & {
  resize?: "none" | "vertical";
  ref?: Ref<HTMLTextAreaElement>;
}) {
  const [layout, { resize = "vertical", className, ref, ...rest }] = pickLayout(props);
  return <textarea ref={ref} style={layout} className={cx("s-input", "is-area", resize === "none" && "is-fixed", className)} {...rest} />;
}

export function Select(props: Omit<SelectHTMLAttributes<HTMLSelectElement>, "size" | "style" | "color"> & LayoutProps & {
  /** cell 30(표 칸) · sm 32 · md 36(기본) · lg 40 */
  size?: FieldSize | "cell";
  /** 고른 값의 상태색 */
  color?: string;
  strong?: boolean;
}) {
  const [layout, { size = "md", color, strong, className, ...rest }] = pickLayout(props);
  return <select className={cx("s-select", `is-${size}`, strong && "is-strong", className)} style={{ ...layout, color }} {...rest} />;
}

export function Checkbox(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "style"> & LayoutProps) {
  const [layout, { className, ...rest }] = pickLayout(props);
  return <input type="checkbox" style={layout} className={cx("s-checkbox-input", className)} {...rest} />;
}

/** 라디오 + 글자 */
export function Radio({ children, disabled, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "style" | "className"> & { children: ReactNode }) {
  return (
    <label className="s-radio" aria-disabled={disabled || undefined}>
      <input type="radio" disabled={disabled} {...rest} />
      {children}
    </label>
  );
}

export function SearchInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, "style"> & LayoutProps) {
  const [style, { className, ...rest }] = pickLayout(props);
  return (
    <div className={cx("s-search", className)} style={style}>
      <Icon name="magnifying-glass" size={14} color="var(--fg3)" />
      <input {...rest} />
    </div>
  );
}

// ─── 탭 ──────────────────────────────────────────────

/** 탭 묶음. underline 밑줄(기본) · pill 작은 알약 · chip 배경색 */
export function Tabs<K extends string>({ items, value, onChange, variant = "underline", accent, className, label }: {
  items: readonly { key: K; label: ReactNode; icon?: string; count?: number; id?: string; controls?: string; ev?: string }[];
  value: K;
  onChange: (key: K) => void;
  variant?: "underline" | "pill" | "chip";
  /** 고른 탭을 브랜드 색으로 */
  accent?: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <div role="tablist" aria-label={label} className={cx("s-tabs", `is-${variant}`, accent && "is-accent", className)}>
      {items.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          id={t.id}
          aria-selected={value === t.key}
          aria-controls={t.controls}
          data-ev={t.ev}
          className="s-tab"
          onClick={() => onChange(t.key)}
        >
          {t.icon && <Icon name={t.icon} size={variant === "chip" ? 14 : 16} />}
          {t.label}
          {t.count !== undefined && <span className="s-tab-count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
