"use client";
// 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다

import { useEffect, useRef, useState } from "react";
import { Box } from "./box";
import { Icon } from "./controls";

// 관리자 목록 열 머리글 필터
// 선택지 3개 이상은 메뉴(ColumnFilter), 2개 이하는 누를 때마다 도는 머리글(CycleFilter), 날짜는 정렬(SortHeader)
// 값 "all" 은 조건 꺼짐

export const ALL = "all";

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface ColumnFilterProps {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  // 모바일 카드 목록 위에 둘 때는 알약 모양
  variant?: "header" | "pill";
  // 권한 때문에 값이 고정된 경우 - 메뉴 없이 지금 값만 보인다
  locked?: boolean;
  lockedTitle?: string;
}

// 바뀔 수 있는 글자를 같은 칸에 겹쳐 두고 지금 것만 보인다 - 가장 긴 글자(굵게) 기준으로 폭이 고정돼 머리글이 흔들리지 않는다
function StableLabel({ labels, current }: { labels: string[]; current: string }) {
  return (
    <span className="s-stable">
      {labels.map((l) => (
        <span key={l} aria-hidden={l !== current} className={l === current ? "is-cur" : undefined}>{l}</span>
      ))}
    </span>
  );
}

export function ColumnFilter({ label, value, options, onChange, variant = "header", locked, lockedTitle }: ColumnFilterProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const active = value !== ALL;
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e.type === "keydown" && (e as KeyboardEvent).key !== "Escape") return;
      if (e.type === "mousedown" && (menuRef.current?.contains(e.target as Node) || btnRef.current?.contains(e.target as Node))) return;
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
    const text = current?.label ?? `담당 ${label}`; // 잠긴 필터에 맡은 값이 여럿이면 "담당 …"
    return (
      <span className={`s-col-filter is-${variant} is-active is-locked`} title={lockedTitle}>
        {variant === "pill" ? `${label}: ${text}` : text}
        <Icon name="lock-simple" />
      </span>
    );
  }

  const pick = (v: string) => {
    onChange(v);
    setOpen(false);
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`s-col-filter is-${variant}${active ? " is-active" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          // 표 래퍼가 overflow 라 메뉴는 화면 기준(fixed)으로 띄운다
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ left: Math.max(8, Math.min(r.left, window.innerWidth - 208)), top: r.bottom + 6 });
          setOpen((v) => !v);
        }}
      >
        {variant === "pill" ? (active ? `${label}: ${current?.label ?? value}` : label) : <StableLabel labels={[label]} current={label} />}
        {variant === "header" && <span className="s-col-filter-dot" aria-label={active ? "필터 켜짐" : undefined} />}
        <Icon name="caret-down" size={12} />
      </button>
      {open && pos && (
        <Box ref={menuRef} className="s-col-menu" role="listbox" aria-label={`${label} 필터`} left={pos.left} top={pos.top}>
          {[{ value: ALL, label: "전체" } as FilterOption, ...options].map((o) => (
            <button
              key={o.value}
              type="button"
              role="option"
              aria-selected={value === o.value}
              className={value === o.value ? "is-on" : ""}
              onClick={() => pick(o.value)}
            >
              <span className="s-col-menu-radio" />
              <span className="s-col-menu-label">{o.label}</span>
              {o.count !== undefined && <span className="s-col-menu-count">{o.count}</span>}
            </button>
          ))}
        </Box>
      )}
    </>
  );
}

// 선택지가 2개 이하인 열 - 누를 때마다 전체 → 값1 → 값2 → 전체 로 돌고, 머리글 글자가 지금 값으로 바뀐다
export function CycleFilter({
  label,
  value,
  options,
  onChange,
  variant = "header",
}: Omit<ColumnFilterProps, "options" | "locked" | "lockedTitle"> & { options: Omit<FilterOption, "count">[] }) {
  const steps = [ALL, ...options.map((o) => o.value)];
  const active = value !== ALL;
  const currentLabel = options.find((o) => o.value === value)?.label ?? label;
  const next = steps[(steps.indexOf(value) + 1) % steps.length];
  const nextLabel = options.find((o) => o.value === next)?.label ?? "전체";
  return (
    <button
      type="button"
      className={`s-col-filter is-${variant}${active ? " is-active" : ""}`}
      title={`${label}: 누르면 ${nextLabel}`}
      aria-label={`${label} 필터, 지금 ${active ? currentLabel : "전체"}. 누르면 ${nextLabel}`}
      onClick={(e) => {
        e.stopPropagation();
        onChange(next);
      }}
    >
      {variant === "pill" ? (
        active ? `${label}: ${currentLabel}` : label
      ) : (
        <StableLabel labels={[label, ...options.map((o) => o.label)]} current={currentLabel} />
      )}
      {variant === "header" && <span className="s-col-filter-dot" />}
      <Icon name="arrows-clockwise" />
    </button>
  );
}

export type SortDir = "desc" | "asc";

// 날짜 열 - 누를 때마다 내림차순(최신순) ↔ 오름차순
export function SortHeader({
  label,
  dir,
  onChange,
  variant = "header",
}: {
  label: string;
  dir: SortDir;
  onChange: (dir: SortDir) => void;
  variant?: "header" | "pill";
}) {
  const next: SortDir = dir === "desc" ? "asc" : "desc";
  return (
    <button
      type="button"
      className={`s-col-filter is-${variant} is-sort`}
      title={dir === "desc" ? "최신순 - 누르면 오래된순" : "오래된순 - 누르면 최신순"}
      onClick={(e) => {
        e.stopPropagation();
        onChange(next);
      }}
    >
      {variant === "pill" ? (dir === "desc" ? "최신순" : "오래된순") : label}
      <Icon name={dir === "desc" ? "arrow-down" : "arrow-up"} />
    </button>
  );
}

// 켠 조건이 있을 때만 보이는 초기화 버튼
export function ResetFiltersButton({ visible, onClick }: { visible: boolean; onClick: () => void }) {
  if (!visible) return null;
  return (
    <button type="button" className="s-filter-reset" onClick={onClick}>
      <Icon name="arrow-counter-clockwise" size={12} />
      필터 초기화
    </button>
  );
}

// 조건별 개수 - 다른 조건은 모두 적용하고, 세는 조건만 뺀 범위에서 센다
export function facetFilter<T, K extends string>(
  items: T[],
  values: Record<K, string>,
  matchers: Record<K, (item: T, value: string) => boolean>,
  extra?: (item: T) => boolean,
) {
  const keys = Object.keys(matchers) as K[];
  const pass = (item: T, skip?: K) =>
    keys.every((k) => k === skip || values[k] === ALL || matchers[k](item, values[k])) && (!extra || extra(item));
  return {
    filtered: items.filter((i) => pass(i)),
    count: (key: K, value: string) => items.filter((i) => pass(i, key) && matchers[key](i, value)).length,
  };
}
