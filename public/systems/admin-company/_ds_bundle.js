/* @ds-bundle: {"format":4,"namespace":"Company_019ddd","components":[{"name":"Button","sourcePath":"ui_kits/adminlte/Button.jsx"},{"name":"Card","sourcePath":"ui_kits/adminlte/Card.jsx"},{"name":"Drawer","sourcePath":"ui_kits/adminlte/Drawer.jsx"},{"name":"Footer","sourcePath":"ui_kits/adminlte/Footer.jsx"},{"name":"Navbar","sourcePath":"ui_kits/adminlte/Navbar.jsx"},{"name":"Sidebar","sourcePath":"ui_kits/adminlte/Sidebar.jsx"},{"name":"SmallBox","sourcePath":"ui_kits/adminlte/SmallBox.jsx"}],"sourceHashes":{"ui_kits/adminlte/Button.jsx":"7253d483b603","ui_kits/adminlte/Card.jsx":"b8ff2b6bf282","ui_kits/adminlte/Drawer.jsx":"1c7105e2dc2a","ui_kits/adminlte/Footer.jsx":"73954e55e161","ui_kits/adminlte/Navbar.jsx":"a83e9198727a","ui_kits/adminlte/Sidebar.jsx":"db5d31684577","ui_kits/adminlte/SmallBox.jsx":"799067d41f33"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.Company_019ddd = window.Company_019ddd || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/adminlte/Button.jsx
try { (() => {
// Button.jsx — Bootstrap 4 + AdminLTE button system
function Button({
  variant = "primary",
  outline = false,
  size,
  block,
  children,
  icon,
  onClick
}) {
  const colorMap = {
    primary: "var(--primary)",
    secondary: "var(--secondary)",
    success: "var(--success)",
    info: "var(--info)",
    warning: "var(--warning)",
    danger: "var(--danger)",
    light: "var(--light)",
    dark: "var(--dark)"
  };
  const c = colorMap[variant];
  const isLight = variant === "warning" || variant === "light";
  const sizeStyle = {
    lg: {
      padding: "0.5rem 1rem",
      fontSize: "var(--fs-lg)",
      borderRadius: "var(--radius-lg)"
    },
    sm: {
      padding: "var(--btn-padding-sm)",
      fontSize: "var(--btn-font-size-sm)",
      borderRadius: "var(--btn-radius-sm)"
    },
    xs: {
      padding: "0.125rem 0.375rem",
      fontSize: "var(--fs-xs)",
      borderRadius: "var(--btn-radius-sm)"
    }
  }[size] || {
    padding: "var(--btn-padding)",
    fontSize: "var(--btn-font-size)",
    borderRadius: "var(--btn-radius)"
  };
  const style = outline ? {
    background: "transparent",
    color: c,
    border: `1px solid ${c}`,
    ...sizeStyle
  } : {
    background: c,
    color: isLight ? "var(--text-heading)" : "var(--white)",
    border: `1px solid ${c}`,
    ...sizeStyle
  };
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: block ? "block" : "inline-block",
      width: block ? "100%" : "auto",
      lineHeight: 1.5,
      fontFamily: "inherit",
      cursor: "pointer",
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement("i", {
    className: icon,
    style: {
      marginRight: 6
    }
  }), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/adminlte/Button.jsx", error: String((e && e.message) || e) }); }

// ui_kits/adminlte/Card.jsx
try { (() => {
// Card.jsx
function Card({
  title,
  accent,
  tools = true,
  children,
  footer
}) {
  const accentColor = {
    primary: "var(--primary)",
    success: "var(--success)",
    info: "var(--info)",
    warning: "var(--warning)",
    danger: "var(--danger)"
  }[accent];
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: accentColor ? {
      borderTop: `3px solid ${accentColor}`
    } : {}
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-header"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "card-title"
  }, title), tools && /*#__PURE__*/React.createElement("div", {
    className: "card-tools"
  }, /*#__PURE__*/React.createElement("button", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-minus"
  })), /*#__PURE__*/React.createElement("button", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-times"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "card-body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "card-footer"
  }, footer));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/adminlte/Card.jsx", error: String((e && e.message) || e) }); }

// ui_kits/adminlte/Drawer.jsx
try { (() => {
// Drawer.jsx — right-side drawer for forms (AdminLTE admin theme)
// Field count ≥ 7 → use a drawer (720px) instead of a modal.
function Drawer({
  open = false,
  title,
  width = 720,
  onClose,
  children,
  footer,
  destroyOnClose = true
}) {
  const overlayStyle = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    opacity: open ? 1 : 0,
    transition: "opacity .25s ease",
    pointerEvents: open ? "auto" : "none",
    zIndex: 1040
  };
  const panelStyle = {
    position: "fixed",
    top: 0,
    right: 0,
    height: "100%",
    width: typeof width === "number" ? width + "px" : width,
    maxWidth: "100%",
    background: "var(--content-bg, #fff)",
    boxShadow: "0 14px 28px rgba(0,0,0,.25), 0 10px 10px rgba(0,0,0,.22)",
    transform: open ? "translateX(0)" : "translateX(100%)",
    transition: "transform .25s ease",
    zIndex: 1041,
    display: "flex",
    flexDirection: "column",
    fontFamily: "var(--font-body)"
  };
  const showBody = open || !destroyOnClose;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: overlayStyle,
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    style: panelStyle,
    role: "dialog",
    "aria-modal": "true",
    "aria-hidden": !open
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 20px",
      borderBottom: "1px solid var(--border-color, #dee2e6)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--fs-h3, 1.125rem)",
      fontWeight: 600,
      color: "var(--text-heading, #1f2d3d)"
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      background: "transparent",
      border: 0,
      fontSize: 18,
      lineHeight: 1,
      color: "var(--text-muted, #6c757d)",
      cursor: "pointer",
      padding: 4
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-times"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 20,
      overflowY: "auto",
      flex: 1
    }
  }, showBody ? children : null), footer && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 20px",
      borderTop: "1px solid var(--border-color, #dee2e6)",
      display: "flex",
      justifyContent: "flex-end",
      gap: 8
    }
  }, footer)));
}
Object.assign(__ds_scope, { Drawer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/adminlte/Drawer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/adminlte/Footer.jsx
try { (() => {
// Footer.jsx
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", null, "Copyright \xA9 2014\u20132026 ", /*#__PURE__*/React.createElement("a", null, "AdminLTE.io"), ". All rights reserved."), /*#__PURE__*/React.createElement("div", {
    className: "version"
  }, /*#__PURE__*/React.createElement("b", null, "Version"), " 3.2.0"));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/adminlte/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/adminlte/Navbar.jsx
try { (() => {
// Navbar.jsx — AdminLTE light navbar
function Navbar() {
  return /*#__PURE__*/React.createElement("nav", {
    className: "navbar"
  }, /*#__PURE__*/React.createElement("ul", {
    className: "nav-left"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-bars"
  }))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Home")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, "Contact"))), /*#__PURE__*/React.createElement("ul", {
    className: "nav-right"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-search"
  }))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-comments"
  }), /*#__PURE__*/React.createElement("span", {
    className: "nb-badge red"
  }, "3"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-bell"
  }), /*#__PURE__*/React.createElement("span", {
    className: "nb-badge yellow"
  }, "15"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-expand-arrows-alt"
  }))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-th-large"
  })))));
}
Object.assign(__ds_scope, { Navbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/adminlte/Navbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/adminlte/Sidebar.jsx
try { (() => {
// Sidebar.jsx — AdminLTE dark sidebar
function Sidebar({
  activeItem = "Dashboard v1"
}) {
  const mainItems = [{
    icon: "fas fa-tachometer-alt",
    label: "Dashboard",
    children: ["Dashboard v1", "Dashboard v2", "Dashboard v3"]
  }, {
    icon: "fas fa-th",
    label: "Widgets",
    badge: {
      text: "New",
      color: "var(--danger)"
    }
  }, {
    icon: "fas fa-copy",
    label: "Layout Options",
    badge: {
      text: "6",
      color: "var(--info)"
    }
  }, {
    icon: "fas fa-chart-pie",
    label: "Charts"
  }, {
    icon: "fas fa-tree",
    label: "UI Elements"
  }, {
    icon: "fas fa-edit",
    label: "Forms"
  }, {
    icon: "fas fa-table",
    label: "Tables"
  }];
  const exampleItems = [{
    icon: "fas fa-calendar-alt",
    label: "Calendar",
    badge: {
      text: "2",
      color: "var(--info)"
    }
  }, {
    icon: "fas fa-image",
    label: "Gallery"
  }, {
    icon: "fas fa-columns",
    label: "Kanban Board"
  }, {
    icon: "fas fa-envelope",
    label: "Mailbox"
  }, {
    icon: "fas fa-book",
    label: "Pages"
  }, {
    icon: "fas fa-ellipsis-h",
    label: "Extras"
  }, {
    icon: "fas fa-search",
    label: "Search"
  }];
  const miscItems = [{
    icon: "fab fa-readme",
    label: "Tabbed IFrame Plugin"
  }, {
    icon: "fas fa-file",
    label: "Documentation"
  }];
  const renderItem = (item, key) => {
    const isActive = item.label === activeItem || item.children && item.children.includes(activeItem);
    const hasChildren = !!item.children;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: key
    }, /*#__PURE__*/React.createElement("div", {
      className: `nav-item ${isActive && !hasChildren ? "active" : ""}`
    }, /*#__PURE__*/React.createElement("i", {
      className: item.icon
    }), /*#__PURE__*/React.createElement("span", null, item.label), item.badge && /*#__PURE__*/React.createElement("span", {
      className: "badge",
      style: {
        background: item.badge.color
      }
    }, item.badge.text), hasChildren && /*#__PURE__*/React.createElement("i", {
      className: "fas fa-angle-left chevron"
    })), hasChildren && isActive && /*#__PURE__*/React.createElement("div", {
      className: "nav-children"
    }, item.children.map(c => /*#__PURE__*/React.createElement("div", {
      key: c,
      className: `nav-item child ${c === activeItem ? "active-light" : ""}`
    }, /*#__PURE__*/React.createElement("i", {
      className: "far fa-circle"
    }), /*#__PURE__*/React.createElement("span", null, c)))));
  };
  return /*#__PURE__*/React.createElement("aside", {
    className: "sidebar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/AdminLTELogo.png",
    alt: "AdminLTE"
  }), /*#__PURE__*/React.createElement("span", null, "AdminLTE 3")), /*#__PURE__*/React.createElement("div", {
    className: "user-panel"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/user2-160x160.jpg",
    alt: "user"
  }), /*#__PURE__*/React.createElement("span", null, "Alexander Pierce")), /*#__PURE__*/React.createElement("div", {
    className: "search"
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Search"
  }), /*#__PURE__*/React.createElement("button", null, /*#__PURE__*/React.createElement("i", {
    className: "fas fa-search"
  }))), /*#__PURE__*/React.createElement("nav", {
    className: "nav"
  }, mainItems.map(renderItem), /*#__PURE__*/React.createElement("div", {
    className: "nav-section"
  }, "EXAMPLES"), exampleItems.map(renderItem), /*#__PURE__*/React.createElement("div", {
    className: "nav-section"
  }, "MISCELLANEOUS"), miscItems.map(renderItem)));
}
Object.assign(__ds_scope, { Sidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/adminlte/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/adminlte/SmallBox.jsx
try { (() => {
// SmallBox.jsx — KPI tile (.small-box)
function SmallBox({
  value,
  label,
  color = "info",
  icon,
  suffix
}) {
  const bg = {
    info: "var(--info)",
    success: "var(--success)",
    warning: "var(--warning)",
    danger: "var(--danger)",
    primary: "var(--primary)"
  }[color];
  const isLight = color === "warning";
  return /*#__PURE__*/React.createElement("div", {
    className: "small-box",
    style: {
      background: bg,
      color: isLight ? "var(--text-heading)" : "var(--white)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "small-box-inner"
  }, /*#__PURE__*/React.createElement("h3", null, value, suffix && /*#__PURE__*/React.createElement("sup", null, suffix)), /*#__PURE__*/React.createElement("p", null, label)), icon && /*#__PURE__*/React.createElement("div", {
    className: "small-box-icon"
  }, /*#__PURE__*/React.createElement("i", {
    className: icon
  })), /*#__PURE__*/React.createElement("a", {
    className: "small-box-footer",
    style: {
      background: isLight ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.1)"
    }
  }, "More info ", /*#__PURE__*/React.createElement("i", {
    className: "fas fa-arrow-circle-right"
  })));
}
Object.assign(__ds_scope, { SmallBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/adminlte/SmallBox.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Drawer = __ds_scope.Drawer;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Navbar = __ds_scope.Navbar;

__ds_ns.Sidebar = __ds_scope.Sidebar;

__ds_ns.SmallBox = __ds_scope.SmallBox;

})();
