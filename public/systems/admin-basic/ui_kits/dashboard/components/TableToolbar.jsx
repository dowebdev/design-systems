// TableToolbar.jsx — Table toolbar with add/filter/sort + search
// Spec class: .s-table-toolbar
function TableToolbar({ onAdd, searchPlaceholder = "Search" }) {
  // Layout:
  // - s-table-toolbar (flex row, gap 8, bg-canvas, border-bottom, top-rounded)
  // - Optional add button (s-icon-btn + ph-plus)
  // - Filter button (s-icon-btn + ph-funnel)
  // - Sort button (s-icon-btn + ph-arrows-down-up)
  // - Spacer
  // - Search input (s-search-sm variant — smaller, with border)

  return (
    <div className="s-table-toolbar">
      {onAdd && (
        <button className="s-icon-btn" aria-label="Add" onClick={onAdd}>
          <i className="ph ph-plus"></i>
        </button>
      )}
      <button className="s-icon-btn" aria-label="Filter">
        <i className="ph ph-funnel"></i>
      </button>
      <button className="s-icon-btn" aria-label="Sort">
        <i className="ph ph-arrows-down-up"></i>
      </button>
      <span className="s-spacer" />
      <div className="s-search s-search-sm" style={{ background: "var(--bg-page)", border: "1px solid var(--border-default)" }}>
        <i className="ph ph-magnifying-glass" style={{ fontSize: 14 }}></i>
        <input placeholder={searchPlaceholder} style={{ fontSize: 12 }} />
      </div>
    </div>
  );
}

window.TableToolbar = TableToolbar;
