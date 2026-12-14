// Topbar.jsx — SnowUI dashboard top bar
// Updated: sidebar toggle + star button on left, history button on right
function Topbar({ title = "Default", onToggleSidebar = () => {}, onToggleNotifications = () => {}, onToggleTheme = () => {} }) {
  return (
    <header className="s-topbar">
      <div className="s-tb-left">
        <button className="s-icon-btn" aria-label="Toggle sidebar" onClick={onToggleSidebar}><i className="ph ph-sidebar-simple"></i></button>
        <button className="s-icon-btn" aria-label="Star"><i className="ph ph-star"></i></button>
        <div className="s-crumb">
          <span className="s-crumb-muted">Dashboards</span>
          <i className="ph ph-caret-right s-crumb-sep"></i>
          <span className="s-crumb-cur">{title}</span>
        </div>
      </div>
      <div className="s-tb-right">
        <div className="s-search">
          <i className="ph ph-magnifying-glass"></i>
          <input placeholder="Search" />
          <span className="s-kbd">⌘/</span>
        </div>
        <button className="s-icon-btn" aria-label="Toggle theme" onClick={onToggleTheme}><i className="ph ph-sun"></i></button>
        <button className="s-icon-btn" aria-label="History"><i className="ph ph-clock-counter-clockwise"></i></button>
        <button className="s-icon-btn" aria-label="Notifications" onClick={onToggleNotifications}><i className="ph ph-bell"></i></button>
      </div>
    </header>
  );
}

window.Topbar = Topbar;
