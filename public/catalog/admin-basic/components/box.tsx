"use client";
// 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다

// 관리자 배치·글자 요소 - 화면은 style 을 직접 쓰지 않고 이 요소의 속성으로 고른다. 속성은 ./props
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ColHTMLAttributes, DetailsHTMLAttributes, ElementType, FormHTMLAttributes, HTMLAttributes, ImgHTMLAttributes, LabelHTMLAttributes, ReactNode, Ref, TdHTMLAttributes } from "react";
import { cx } from "./controls";
import { splitProps, toStyle, type AllProps, type LayoutProps, type Surface } from "./props";

// ─── 요소 ────────────────────────────────────────────

type Tag = "div" | "span" | "p" | "section" | "header" | "footer" | "ul" | "ol" | "li" | "label" | "strong" | "em" | "small" | "a" | "h1" | "h2" | "h3" | "h4" | "td" | "th" | "tr" | "dl" | "dt" | "dd" | "figure" | "figcaption" | "pre" | "table" | "thead" | "tbody" | "col" | "colgroup" | "img" | "nav" | "aside"
  | "main" | "form" | "button" | "fieldset" | "legend" | "details" | "summary" | "canvas";

type HtmlProps = Omit<HTMLAttributes<HTMLElement>, "style" | "color"> &
  Partial<Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel" | "download">> &
  Partial<Pick<LabelHTMLAttributes<HTMLLabelElement>, "htmlFor">> &
  Partial<Pick<TdHTMLAttributes<HTMLTableCellElement>, "colSpan" | "rowSpan" | "scope">> &
  Partial<Pick<ColHTMLAttributes<HTMLTableColElement>, "span">> &
  Partial<Pick<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "loading" | "decoding" | "draggable" | "onLoad" | "onError">> &
  Partial<Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "disabled" | "name" | "value">> &
  Partial<Pick<FormHTMLAttributes<HTMLFormElement>, "noValidate" | "autoComplete">> &
  Partial<Pick<DetailsHTMLAttributes<HTMLDetailsElement>, "open">> & {
    [key: `data-${string}`]: string | number | boolean | undefined;
  };

export type BoxProps = AllProps & HtmlProps & {
  as?: Tag;
  /** flex · inline-flex · grid · block · inline-block · inline · none - 묶음은 Row·Stack·Grid 를 쓴다 */
  display?: "flex" | "inline-flex" | "grid" | "block" | "inline-block" | "inline" | "none";
  /** flex 방향 - Stack 은 column */
  direction?: "row" | "column";
  /** 그리드 칸 - 숫자면 같은 너비 n칸, 글자면 grid-template-columns 그대로 */
  cols?: number | string;
  /** 데이터로 계산되는 값을 CSS 변수로 넘길 때만 (예: 언급 횟수로 정한 글자 크기). 받는 쪽은 그 화면 CSS 모듈 */
  vars?: Record<`--${string}`, string | number>;
  ref?: Ref<HTMLElement>;
  children?: ReactNode;
};

/** 모든 배치·글자 요소의 바탕. 화면에서는 보통 Row·Stack·Grid·Text 를 쓴다 */
export function Box({ as = "div", display, direction, cols, vars, className, ref, ...props }: BoxProps) {
  const [own, rest] = splitProps(props);
  const style = toStyle(own);
  if (display) style.display = display;
  if (direction) style.flexDirection = direction;
  if (cols !== undefined) style.gridTemplateColumns = typeof cols === "number" ? `repeat(${cols}, minmax(0, 1fr))` : cols;
  if (vars) Object.assign(style, vars);
  const El = as as ElementType;
  // 마우스 올림 바탕은 :hover 라 클래스로 (값은 --hover-bg)
  return <El ref={ref} className={cx(own.hoverBg && "s-hover-bg", className) || undefined} style={Object.keys(style).length ? style : undefined} {...rest} />;
}

type FlowBoxProps = Omit<BoxProps, "display" | "direction">;

/** 가로 줄 (display:flex). inline 이면 inline-flex */
export function Row({ inline, ...p }: FlowBoxProps & { inline?: boolean }) {
  return <Box display={inline ? "inline-flex" : "flex"} {...p} />;
}

/** 세로 묶음 (flex column) */
export function Stack({ inline, ...p }: FlowBoxProps & { inline?: boolean }) {
  return <Box display={inline ? "inline-flex" : "flex"} direction="column" {...p} />;
}

/** 그리드 - cols 로 칸 */
export function Grid(p: Omit<BoxProps, "display">) {
  return <Box display="grid" {...p} />;
}

/** 글자 - 기본 span. 문단은 as="p" (바깥 여백 0 은 m={0}) */
export function Text({ as = "span", ...p }: BoxProps) {
  return <Box as={as} {...p} />;
}

/** 작고 흐린 안내 글자 (sub · muted) - 표 아래 설명·건수·상태 글 */
export function Muted(p: BoxProps) {
  return <Text size="sub" tone="muted" {...p} />;
}

/**
 * 진행 막대 - 바탕 막대 안을 value% 만큼 채운다
 * color 는 데이터로 정해지는 색(상태·차트), fill 은 토큰 단계. motion 은 차오르는 움직임(ease·snap·spring)
 */
export function ProgressBar({ value, color, fill, track = "border", h = 4, motion, ...layout }: {
  value: number; color?: string; fill?: Surface; track?: Surface; h?: number; motion?: "ease" | "snap" | "spring";
} & LayoutProps) {
  return (
    <Box h={h} bg={track} radius="sm" overflow="hidden" {...layout}>
      <Box h="100%" w={`${value}%`} bgColor={color} bg={fill} radius="sm" animateWidth={motion} />
    </Box>
  );
}

/** 가로로 넘치면 스크롤 (넓은 표 감싸개) */
export function ScrollX({ className, ...p }: Omit<BoxProps, "overflowX">) {
  return <Box overflowX="auto" className={cx(className)} {...p} />;
}

/** 세로 구분선 - 높이는 h */
export function VDivider({ h = 20, ...p }: Pick<LayoutProps, "h" | "m" | "ml" | "mr">) {
  return <Box w={1} h={h} bg="border" shrink={0} {...p} />;
}
