// Sidebar.jsx — AdminLTE dark sidebar
export function Sidebar({ activeItem = "Dashboard v1" }) {
  const mainItems = [
    { icon: "fas fa-tachometer-alt", label: "Dashboard", children: ["Dashboard v1", "Dashboard v2", "Dashboard v3"] },
    { icon: "fas fa-th", label: "Widgets", badge: { text: "New", color: "var(--danger)" } },
    { icon: "fas fa-copy", label: "Layout Options", badge: { text: "6", color: "var(--info)" } },
    { icon: "fas fa-chart-pie", label: "Charts" },
    { icon: "fas fa-tree", label: "UI Elements" },
    { icon: "fas fa-edit", label: "Forms" },
    { icon: "fas fa-table", label: "Tables" },
  ];
  const exampleItems = [
    { icon: "fas fa-calendar-alt", label: "Calendar", badge: { text: "2", color: "var(--info)" } },
    { icon: "fas fa-image", label: "Gallery" },
    { icon: "fas fa-columns", label: "Kanban Board" },
    { icon: "fas fa-envelope", label: "Mailbox" },
    { icon: "fas fa-book", label: "Pages" },
    { icon: "fas fa-ellipsis-h", label: "Extras" },
    { icon: "fas fa-search", label: "Search" },
  ];
  const miscItems = [
    { icon: "fab fa-readme", label: "Tabbed IFrame Plugin" },
    { icon: "fas fa-file", label: "Documentation" },
  ];

  const renderItem = (item, key) => {
    const isActive = item.label === activeItem || (item.children && item.children.includes(activeItem));
    const hasChildren = !!item.children;
    return (
      <React.Fragment key={key}>
        <div className={`nav-item ${isActive && !hasChildren ? "active" : ""}`}>
          <i className={item.icon}></i>
          <span>{item.label}</span>
          {item.badge && <span className="badge" style={{ background: item.badge.color }}>{item.badge.text}</span>}
          {hasChildren && <i className="fas fa-angle-left chevron"></i>}
        </div>
        {hasChildren && isActive && (
          <div className="nav-children">
            {item.children.map((c) => (
              <div key={c} className={`nav-item child ${c === activeItem ? "active-light" : ""}`}>
                <i className="far fa-circle"></i>
                <span>{c}</span>
              </div>
            ))}
          </div>
        )}
      </React.Fragment>
    );
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="../../assets/AdminLTELogo.png" alt="AdminLTE" />
        <span>AdminLTE 3</span>
      </div>
      <div className="user-panel">
        <img src="../../assets/user2-160x160.jpg" alt="user" />
        <span>Alexander Pierce</span>
      </div>
      <div className="search">
        <input placeholder="Search" />
        <button><i className="fas fa-search"></i></button>
      </div>
      <nav className="nav">
        {mainItems.map(renderItem)}
        <div className="nav-section">EXAMPLES</div>
        {exampleItems.map(renderItem)}
        <div className="nav-section">MISCELLANEOUS</div>
        {miscItems.map(renderItem)}
      </nav>
    </aside>
  );
}
