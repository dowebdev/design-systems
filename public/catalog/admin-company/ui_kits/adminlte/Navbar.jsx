// Navbar.jsx — AdminLTE light navbar
export function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-left">
        <li><a><i className="fas fa-bars"></i></a></li>
        <li><a>Home</a></li>
        <li><a>Contact</a></li>
      </ul>
      <ul className="nav-right">
        <li><a><i className="fas fa-search"></i></a></li>
        <li><a><i className="fas fa-comments"></i><span className="nb-badge red">3</span></a></li>
        <li><a><i className="fas fa-bell"></i><span className="nb-badge yellow">15</span></a></li>
        <li><a><i className="fas fa-expand-arrows-alt"></i></a></li>
        <li><a><i className="fas fa-th-large"></i></a></li>
      </ul>
    </nav>
  );
}
