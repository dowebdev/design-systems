"use client";
// 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다

// 목록 아래 페이지 넘김·한 페이지 건수 - 모양은 ui.css 의 s-pager·s-pg·s-perpage-toggle
import { Icon } from "./controls";
import { Text } from "./box";

// ── 건수 토글 ──────────────────────────────────────────
export function PerPageToggle({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const opts = [20, 50, 100];
  return (
    <button
      className="s-perpage-toggle"
      onClick={() => onChange(opts[(opts.indexOf(value) + 1) % opts.length])}
      title="클릭하여 건수 변경"
    >
      <Icon name="rows" size={14} />
      {value}건
    </button>
  );
}

// ── 페이지네이션 ──────────────────────────────────────
export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const pages: (number | "dots")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (page > 3) pages.push("dots");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
    if (page < totalPages - 2) pages.push("dots");
    pages.push(totalPages);
  }

  return (
    <div className="s-pager">
      <button className="s-pg-arrow" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        <Icon name="caret-left" size={14} />
      </button>
      {pages.map((p, idx) =>
        p === "dots" ? (
          <Text key={`dots-${idx}`} className="s-pg" cursor="default" tone="muted">...</Text>
        ) : (
          <button key={p} className={`s-pg${p === page ? " is-active" : ""}`} onClick={() => onPageChange(p)}>{p}</button>
        )
      )}
      <button className="s-pg-arrow" disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>
        <Icon name="caret-right" size={14} />
      </button>
    </div>
  );
}
