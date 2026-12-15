// Sidebar.jsx — SnowUI dashboard left navigation
// Updated: collapsed mode (icon-only), favorites/recently tab switching, transition animation
function Sidebar({ activeKey = "default", collapsed = false, onNavigate = () => {} }) {
  const [favTab, setFavTab] = React.useState("favorites");
  const fav = ["Overview", "Projects"];
  const recent = ["Q3 review", "Marketing site"];
  const favItems = favTab === "favorites" ? fav : recent;

  const dash = [
    { key: "default", label: "Default", icon: "ChartPieSlice" },
    { key: "ecommerce", label: "eCommerce", icon: "ShoppingBagOpen" },
    { key: "projects", label: "Projects", icon: "FolderNotch" },
    { key: "courses", label: "Online Courses", icon: "BookOpen" },
  ];

  const pages = [
    { key: "profile", label: "User Profile", icon: "IdentificationBadge", expandable: true,
      children: ["Overview", "Projects", "Campaigns", "Documents", "Followers"] },
    { key: "account", label: "Account", icon: "IdentificationCard" },
    { key: "corporate", label: "Corporate", icon: "UsersThree" },
    { key: "blog", label: "Blog", icon: "Notebook" },
    { key: "social", label: "Social", icon: "ChatsCircle" },
  ];

  const NavItem = ({ item, expanded, active }) => (
    <div className={`s-nav-item ${active ? "is-active" : ""}`} onClick={() => onNavigate(item.key)} title={collapsed ? item.label : undefined}>
      <i className={`ph ph-${kebab(item.icon)}`} aria-hidden="true" style={collapsed ? { fontSize: 20 } : undefined}></i>
      {!collapsed && <span>{item.label}</span>}
      {!collapsed && item.expandable ? <i className={`ph ph-caret-${expanded ? "down" : "right"} caret`}></i> : null}
    </div>
  );

  // Collapsed mode: width 60px, icon-only nav, no labels, no favorites section
  // Expanded mode: width 212px, full labels, favorites/recently tabs
  // Transition: width 180ms ease-snap

  return (
    <aside className="s-sidebar" style={{
      width: "100%",
      overflow: "hidden",
    }}>
      <div className="s-brand">
        <div className="s-avatar"
          style={{ backgroundImage: "url(../assets/avatars/byewind.png)" }} />
        {!collapsed && <span className="s-brand-name">ByeWind</span>}
      </div>

      {/* Favorites / Recently — hidden in collapsed mode */}
      {!collapsed && (
        <nav className="s-section">
          <div className="s-tabs">
            <span className={`s-tab ${favTab === "favorites" ? "is-active" : ""}`} onClick={() => setFavTab("favorites")}>Favorites</span>
            <span className={`s-tab ${favTab === "recently" ? "is-active" : ""}`} onClick={() => setFavTab("recently")}>Recently</span>
          </div>
          <ul className="s-list">
            {favItems.map((f) => (
              <li key={f} className="s-leaf">
                <span className="s-bullet" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <nav className="s-section">
        {!collapsed && <div className="s-section-label">Dashboards</div>}
        <ul className="s-list">
          {dash.map((d) => (
            <li key={d.key}>
              <NavItem item={d} active={activeKey === d.key} />
            </li>
          ))}
        </ul>
      </nav>

      <nav className="s-section">
        {!collapsed && <div className="s-section-label">Pages</div>}
        <ul className="s-list">
          {pages.map((p) => (
            <li key={p.key}>
              <NavItem item={p} expanded={p.key === "profile"} active={activeKey === p.key} />
              {!collapsed && p.expandable && p.key === "profile" ? (
                <ul className="s-sublist">
                  {p.children.map((c, i) => (
                    <li key={c} className={`s-sub ${i === 0 ? "is-active" : ""}`}>{c}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

function kebab(s) {
  return s.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}

window.Sidebar = Sidebar;
