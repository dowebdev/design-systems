// Pagination.jsx — Page number buttons with left/right arrows
// Spec classes: .s-pager, .s-pg, .s-pg-arrow
function Pagination({ current = 1, total = 5, onChange = () => {} }) {
  // Layout:
  // - s-pager (flex, center-justified, gap 4, px 16, py 12)
  // - Left arrow: s-pg-arrow (CaretLeft), disabled when page === 1
  // - Page buttons: s-pg, active gets .is-active (bg-canvas, font-weight 600)
  // - Right arrow: s-pg-arrow (CaretRight), disabled when page === total

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="s-pager">
      <button
        className="s-pg-arrow"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      >
        <i className="ph ph-caret-left"></i>
      </button>
      {pages.map((p) => (
        <span
          key={p}
          className={`s-pg ${p === current ? "is-active" : ""}`}
          onClick={() => onChange(p)}
        >
          {p}
        </span>
      ))}
      <button
        className="s-pg-arrow"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
      >
        <i className="ph ph-caret-right"></i>
      </button>
    </div>
  );
}

window.Pagination = Pagination;
