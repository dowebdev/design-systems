/* @ds-bundle: {"format":3,"namespace":"Basic_019dd7","components":[],"sourceHashes":{"tailwind.config.js":"05c3211a8752","ui_kits/dashboard/components/MetricCards.jsx":"c6464e71f96f","ui_kits/dashboard/components/NotificationsPanel.jsx":"fdf49ce91d45","ui_kits/dashboard/components/OrderTable.jsx":"213824a4dc33","ui_kits/dashboard/components/Pagination.jsx":"80cc6ad86fb4","ui_kits/dashboard/components/ProjectionsChart.jsx":"cce43b5934ef","ui_kits/dashboard/components/RevenueByLocation.jsx":"4da2e55fdb75","ui_kits/dashboard/components/RevenueChart.jsx":"4163ef7f8c36","ui_kits/dashboard/components/SalesDonut.jsx":"103a3b106b8a","ui_kits/dashboard/components/Sidebar.jsx":"bf5a95712885","ui_kits/dashboard/components/TableToolbar.jsx":"d2395b5a5733","ui_kits/dashboard/components/TopProducts.jsx":"a993663aa869","ui_kits/dashboard/components/Topbar.jsx":"e81d6724e092","uploads/Pagination.jsx":"80cc6ad86fb4","uploads/ProjectionsChart.jsx":"cce43b5934ef","uploads/RevenueByLocation.jsx":"4da2e55fdb75","uploads/RevenueChart.jsx":"4163ef7f8c36","uploads/SalesDonut.jsx":"103a3b106b8a","uploads/Sidebar.jsx":"b443aff22f3d","uploads/TableToolbar.jsx":"d2395b5a5733","uploads/Topbar.jsx":"e81d6724e092"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.Basic_019dd7 = window.Basic_019dd7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// tailwind.config.js
try { (() => {
/** SnowUI — Tailwind v3 config
 *  Drop into your project as `tailwind.config.js`.
 *  Pair with the CSS variables defined in colors_and_type.css.
 */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,html}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Themed (flip in dark mode via CSS vars in colors_and_type.css)
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          hover: "rgb(var(--brand-hover) / <alpha-value>)"
        },
        bg1: "rgb(var(--bg1) / <alpha-value>)",
        bg2: "rgb(var(--bg2) / <alpha-value>)",
        bg4: "#EDEEFC",
        bg5: "rgb(var(--bg5) / <alpha-value>)",
        // Fixed color styles
        purple: "#C9B3ED",
        indigo: "#9F9FF8",
        cyan: "#A1E3CB",
        mint: "#95A4FC",
        "blue-soft": "#CBDDFF",
        "green-soft": "#BAEDBD",
        "orange-soft": "#FFE5A0",
        "red-soft": "#FFA5A5",
        yellow: "#F1B44C",
        hero: "#E5ECF6",
        // Status (dashboard)
        "status-progress": "#8A8CD9",
        "status-complete": "#4AA785",
        "status-pending": "#59A8D4",
        "status-approved": "#FFC555"
      },
      fontFamily: {
        sans: ["Pretendard", "-apple-system", "BlinkMacSystemFont", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      fontSize: {
        // [size, lineHeight]
        xs: ["12px", {
          lineHeight: "1.5"
        }],
        sm: ["14px", {
          lineHeight: "1.43"
        }],
        base: ["16px", {
          lineHeight: "1.5"
        }],
        lg: ["18px", {
          lineHeight: "1.55"
        }],
        "2xl": ["24px", {
          lineHeight: "1.33"
        }],
        "5xl": ["48px", {
          lineHeight: "1.0"
        }]
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px"
      },
      spacing: {
        // 4-multiple scale
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "7": "28px",
        "8": "32px",
        "10": "40px",
        "12": "48px",
        "20": "80px"
      },
      boxShadow: {
        sm: "0 1px 3px 0 rgba(0,0,0,0.10), 0 1px 2px -1px rgba(0,0,0,0.10)",
        lg: "0 10px 15px -3px rgba(0,0,0,0.10), 0 4px 6px -4px rgba(0,0,0,0.10)"
      },
      backdropBlur: {
        20: "20px",
        40: "40px"
      },
      transitionTimingFunction: {
        "in-out-soft": "cubic-bezier(0.4, 0, 0.2, 1)",
        snap: "cubic-bezier(0.2, 0.8, 0.2, 1)"
      },
      transitionDuration: {
        fast: "150ms",
        normal: "200ms",
        slow: "300ms"
      }
    }
  },
  plugins: []
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "tailwind.config.js", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/MetricCards.jsx
try { (() => {
// MetricCards.jsx — hero metric cards (4-up)
// Backgrounds use --card-bg-a / --card-bg-b so they flip cleanly in dark mode.
// Text uses --card-fg / --card-fg-sub / --card-fg-muted.
function MetricCards() {
  const cards = [{
    label: "Customers",
    value: "3,781",
    delta: "+11.01%",
    up: true,
    bg: "var(--card-bg-a)"
  }, {
    label: "Orders",
    value: "1,219",
    delta: "−0.03%",
    up: false,
    bg: "var(--card-bg-b)"
  }, {
    label: "Revenue",
    value: "$695",
    delta: "+15.03%",
    up: true,
    bg: "var(--card-bg-b)"
  }, {
    label: "Growth",
    value: "30.1%",
    delta: "+6.08%",
    up: true,
    bg: "var(--card-bg-a)"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-metrics"
  }, cards.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.label,
    className: "s-metric",
    style: {
      background: c.bg
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-metric-label",
    style: {
      color: "var(--card-fg)"
    }
  }, c.label), /*#__PURE__*/React.createElement("div", {
    className: "s-metric-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-metric-value",
    style: {
      color: "var(--card-fg)"
    }
  }, c.value), /*#__PURE__*/React.createElement("div", {
    className: `s-metric-delta ${c.up ? "up" : "down"}`,
    style: {
      color: c.up ? "var(--card-fg-sub)" : "var(--card-fg-muted)"
    }
  }, c.delta, /*#__PURE__*/React.createElement("i", {
    className: `ph ph-trend-${c.up ? "up" : "down"}`
  }))))));
}
window.MetricCards = MetricCards;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/MetricCards.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/NotificationsPanel.jsx
try { (() => {
// NotificationsPanel.jsx — right rail with notifications, activities, contacts
function NotificationsPanel() {
  const notifs = [{
    icon: "bug",
    text: "You have a bug that needs...",
    time: "Just now"
  }, {
    icon: "user",
    text: "New user registered",
    time: "59 minutes ago"
  }, {
    icon: "bug",
    text: "You have a bug that needs...",
    time: "12 hours ago"
  }, {
    icon: "broadcast",
    text: "Andi Lane subscribed to you",
    time: "Today, 11:59 AM"
  }];
  const acts = [{
    who: "byewind",
    text: "You have a bug that needs...",
    time: "Just now"
  }, {
    who: "female-14",
    text: "Released a new version",
    time: "59 minutes ago"
  }, {
    who: "2c391577d6d0",
    text: "Submitted a bug",
    time: "12 hours ago"
  }, {
    who: "3bcd9f279d06",
    text: "Modified A data in Page X",
    time: "Today, 11:59 AM"
  }, {
    who: "4f050c9b8fef",
    text: "Deleted a page in Project X",
    time: "Feb 2, 2026"
  }];
  const contacts = [{
    who: "byewind",
    name: "Natali Craig"
  }, {
    who: "female-14",
    name: "Drew Cano"
  }, {
    who: "2c391577d6d0",
    name: "Orlando Diggs"
  }, {
    who: "3bcd9f279d06",
    name: "Andi Lane"
  }, {
    who: "4f050c9b8fef",
    name: "Kate Morrison"
  }, {
    who: "6b523fbe7c6e",
    name: "Koray Okumus"
  }];
  const iconBg = {
    bug: "#E3F5FF",
    user: "#E5ECF6",
    broadcast: "#C6C7F8"
  };
  const iconGlyph = {
    bug: "ph-bug",
    user: "ph-user-plus",
    broadcast: "ph-broadcast"
  };
  return /*#__PURE__*/React.createElement("aside", {
    className: "s-rail"
  }, /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "s-rail-title"
  }, "Notifications"), /*#__PURE__*/React.createElement("ul", {
    className: "s-rail-list"
  }, notifs.map((n, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-rail-icon",
    style: {
      background: iconBg[n.icon]
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ${iconGlyph[n.icon]}`
  })), /*#__PURE__*/React.createElement("div", {
    className: "s-rail-text"
  }, /*#__PURE__*/React.createElement("div", null, n.text), /*#__PURE__*/React.createElement("div", {
    className: "s-rail-time"
  }, n.time)))))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "s-rail-title"
  }, "Activities"), /*#__PURE__*/React.createElement("ul", {
    className: "s-rail-list s-rail-list-line"
  }, acts.map((a, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-rail-av",
    style: {
      backgroundImage: `url(../../assets/avatars/${a.who}.png)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "s-rail-text"
  }, /*#__PURE__*/React.createElement("div", null, a.text), /*#__PURE__*/React.createElement("div", {
    className: "s-rail-time"
  }, a.time)))))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "s-rail-title"
  }, "Contacts"), /*#__PURE__*/React.createElement("ul", {
    className: "s-rail-list s-rail-list-tight"
  }, contacts.map((c, i) => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-rail-av",
    style: {
      backgroundImage: `url(../../assets/avatars/${c.who}.png)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "s-rail-text"
  }, /*#__PURE__*/React.createElement("div", null, c.name)))))));
}
window.NotificationsPanel = NotificationsPanel;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/NotificationsPanel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/OrderTable.jsx
try { (() => {
// OrderTable.jsx — order list page
function OrderTable() {
  const rows = [{
    id: "#CM9801",
    who: "byewind",
    name: "ByeWind",
    project: "Landing Page",
    addr: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
    color: "#8A8CD9"
  }, {
    id: "#CM9802",
    who: "female-14",
    name: "Natali Craig",
    project: "CRM Admin pages",
    addr: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
    color: "#4AA785"
  }, {
    id: "#CM9803",
    who: "2c391577d6d0",
    name: "Drew Cano",
    project: "Client Project",
    addr: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: "Pending",
    color: "#59A8D4"
  }, {
    id: "#CM9804",
    who: "3bcd9f279d06",
    name: "Orlando Diggs",
    project: "Admin Dashboard",
    addr: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
    color: "#FFC555"
  }, {
    id: "#CM9805",
    who: "4f050c9b8fef",
    name: "Andi Lane",
    project: "App Landing Page",
    addr: "Nest Lane Olivette",
    date: "Feb 2, 2026",
    status: "Rejected",
    color: "rgba(28,28,28,0.4)"
  }, {
    id: "#CM9806",
    who: "6b523fbe7c6e",
    name: "Kate Morrison",
    project: "EditorX template",
    addr: "Wheeler Ridge Tulsa",
    date: "Feb 1, 2026",
    status: "In Progress",
    color: "#8A8CD9"
  }, {
    id: "#CM9807",
    who: "6ba83ceb607a",
    name: "Koray Okumus",
    project: "Mobile App",
    addr: "Round Table Avenue",
    date: "Jan 31, 2026",
    status: "Complete",
    color: "#4AA785"
  }];
  const [sel, setSel] = React.useState(new Set());
  const toggle = id => {
    const n = new Set(sel);
    n.has(id) ? n.delete(id) : n.add(id);
    setSel(n);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card",
    style: {
      padding: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-toolbar"
  }, /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-plus"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-funnel"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-arrows-down-up"
  })), /*#__PURE__*/React.createElement("div", {
    className: "s-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "s-search s-search-sm"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-magnifying-glass"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search"
  }))), /*#__PURE__*/React.createElement("table", {
    className: "s-tbl s-tbl-orders"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: {
      width: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-checkbox"
  })), /*#__PURE__*/React.createElement("th", null, "Order ID"), /*#__PURE__*/React.createElement("th", null, "User"), /*#__PURE__*/React.createElement("th", null, "Project"), /*#__PURE__*/React.createElement("th", null, "Address"), /*#__PURE__*/React.createElement("th", null, "Date"), /*#__PURE__*/React.createElement("th", null, "Status"))), /*#__PURE__*/React.createElement("tbody", null, rows.map(r => /*#__PURE__*/React.createElement("tr", {
    key: r.id,
    className: sel.has(r.id) ? "is-sel" : ""
  }, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: `s-checkbox ${sel.has(r.id) ? "is-on" : ""}`,
    onClick: () => toggle(r.id)
  })), /*#__PURE__*/React.createElement("td", null, r.id), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "s-name-cell"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-rail-av",
    style: {
      backgroundImage: `url(../../assets/avatars/${r.who}.png)`
    }
  }), r.name)), /*#__PURE__*/React.createElement("td", null, r.project), /*#__PURE__*/React.createElement("td", null, r.addr), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "s-date-cell"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-calendar-blank"
  }), r.date)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "s-status"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-dot",
    style: {
      background: r.color
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: r.color
    }
  }, r.status))))))), /*#__PURE__*/React.createElement("div", {
    className: "s-pager"
  }, /*#__PURE__*/React.createElement("button", {
    className: "s-pg-arrow"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-left"
  })), /*#__PURE__*/React.createElement("span", {
    className: "s-pg is-active"
  }, "1"), /*#__PURE__*/React.createElement("span", {
    className: "s-pg"
  }, "2"), /*#__PURE__*/React.createElement("span", {
    className: "s-pg"
  }, "3"), /*#__PURE__*/React.createElement("span", {
    className: "s-pg"
  }, "4"), /*#__PURE__*/React.createElement("span", {
    className: "s-pg"
  }, "5"), /*#__PURE__*/React.createElement("button", {
    className: "s-pg-arrow"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-right"
  }))));
}
window.OrderTable = OrderTable;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/OrderTable.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/Pagination.jsx
try { (() => {
// Pagination.jsx — Page number buttons with left/right arrows
// Spec classes: .s-pager, .s-pg, .s-pg-arrow
function Pagination({
  current = 1,
  total = 5,
  onChange = () => {}
}) {
  // Layout:
  // - s-pager (flex, center-justified, gap 4, px 16, py 12)
  // - Left arrow: s-pg-arrow (CaretLeft), disabled when page === 1
  // - Page buttons: s-pg, active gets .is-active (bg-canvas, font-weight 600)
  // - Right arrow: s-pg-arrow (CaretRight), disabled when page === total

  const pages = Array.from({
    length: total
  }, (_, i) => i + 1);
  return /*#__PURE__*/React.createElement("div", {
    className: "s-pager"
  }, /*#__PURE__*/React.createElement("button", {
    className: "s-pg-arrow",
    disabled: current === 1,
    onClick: () => onChange(current - 1)
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-left"
  })), pages.map(p => /*#__PURE__*/React.createElement("span", {
    key: p,
    className: `s-pg ${p === current ? "is-active" : ""}`,
    onClick: () => onChange(p)
  }, p)), /*#__PURE__*/React.createElement("button", {
    className: "s-pg-arrow",
    disabled: current === total,
    onClick: () => onChange(current + 1)
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-right"
  })));
}
window.Pagination = Pagination;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/Pagination.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/ProjectionsChart.jsx
try { (() => {
// ProjectionsChart.jsx — Grouped bar chart with rounded tops
// Updated: stacked → grouped, borderRadius 0 → [4,4,0,0]
function ProjectionsChart() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !window.Chart) return;
    const ctx = ref.current.getContext("2d");
    const chart = new window.Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: "Projection",
          data: [22, 28, 21, 28, 16, 22],
          backgroundColor: "var(--color-indigo-a, #C6C7F8)",
          borderRadius: {
            topLeft: 4,
            topRight: 4
          },
          barThickness: 18
        }, {
          label: "Actual",
          data: [18, 22, 17, 24, 12, 18],
          backgroundColor: "var(--color-blue-a, #A8C5DA)",
          borderRadius: {
            topLeft: 4,
            topRight: 4
          },
          barThickness: 18
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              }
            }
          },
          y: {
            grid: {
              color: "var(--border-subtle)"
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              },
              callback: v => v + "M"
            },
            beginAtZero: true,
            max: 30
          }
        }
      }
    });
    return () => chart.destroy();
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-title",
    style: {
      marginBottom: 12
    }
  }, "Projections vs Actuals"), /*#__PURE__*/React.createElement("div", {
    className: "s-chart-canvas-wrap",
    style: {
      height: 168
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: ref
  })));
}
window.ProjectionsChart = ProjectionsChart;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/ProjectionsChart.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/RevenueByLocation.jsx
try { (() => {
// RevenueByLocation.jsx — Map + city list with left accent border
// Updated: progress bars → left accent border style, hardcoded hex → CSS vars
function RevenueByLocation() {
  const items = [{
    city: "New York",
    num: "72K"
  }, {
    city: "San Francisco",
    num: "39K"
  }, {
    city: "Sydney",
    num: "25K"
  }, {
    city: "Singapore",
    num: "61K"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card s-card-narrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-title"
  }, "Revenue by Location"), /*#__PURE__*/React.createElement("div", {
    className: "s-map",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 220 110",
    width: "100%",
    preserveAspectRatio: "xMidYMid meet"
  }, /*#__PURE__*/React.createElement("g", {
    fill: "var(--color-blue-a, #A8C5DA)",
    opacity: "0.6"
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "40",
    cy: "40",
    rx: "28",
    ry: "14"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "110",
    cy: "36",
    rx: "36",
    ry: "18"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "170",
    cy: "44",
    rx: "22",
    ry: "11"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "50",
    cy: "78",
    rx: "14",
    ry: "10"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "118",
    cy: "80",
    rx: "20",
    ry: "9"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "180",
    cy: "84",
    rx: "14",
    ry: "10"
  })), /*#__PURE__*/React.createElement("g", {
    fill: "var(--fg1)"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "48",
    cy: "40",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "40",
    cy: "46",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "170",
    cy: "86",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "180",
    cy: "78",
    r: "2.5"
  })))), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it.city,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      borderLeft: "3px solid var(--color-blue-a, #A8C5DA)",
      paddingLeft: 8,
      paddingTop: 2,
      paddingBottom: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 12px/18px var(--font-sans)",
      color: "var(--fg1)"
    }
  }, it.city), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 12px/18px var(--font-sans)",
      color: "var(--fg1)",
      marginLeft: "auto",
      fontVariantNumeric: "tabular-nums"
    }
  }, it.num)))));
}
window.RevenueByLocation = RevenueByLocation;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/RevenueByLocation.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/RevenueChart.jsx
try { (() => {
// RevenueChart.jsx — Line chart with switchable tabs
// Updated: tabs are now interactive, colors use CSS vars
function RevenueChart() {
  const [activeTab, setActiveTab] = React.useState(0);
  const ref = React.useRef(null);
  const chartRef = React.useRef(null);
  const tabs = [{
    label: "Total Users",
    thisLabel: "This year",
    lastLabel: "Last year",
    thisVal: "$58,211",
    lastVal: "$68,768",
    data: {
      this: [12, 18, 12, 16, 21, 32],
      last: [10, 16, 18, 12, 14, 20]
    },
    suffix: "M"
  }, {
    label: "Total Projects",
    thisLabel: "Active",
    lastLabel: "Completed",
    thisVal: "96",
    lastVal: "76",
    data: {
      this: [8, 14, 10, 20, 18, 26],
      last: [6, 10, 14, 16, 12, 18]
    },
    suffix: "M"
  }, {
    label: "Operating Status",
    thisLabel: "Uptime",
    lastLabel: "Target",
    thisVal: "99%",
    lastVal: "93%",
    data: {
      this: [95, 92, 88, 96, 94, 99],
      last: [88, 90, 85, 91, 89, 93]
    },
    suffix: "%"
  }];
  const buildChart = tabIdx => {
    if (!ref.current || !window.Chart) return;
    chartRef.current?.destroy();
    const t = tabs[tabIdx];
    const ctx = ref.current.getContext("2d");
    chartRef.current = new window.Chart(ctx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: t.thisLabel,
          data: t.data.this,
          borderColor: "var(--fg1)",
          backgroundColor: "transparent",
          tension: 0.4,
          borderWidth: 2.5,
          pointRadius: 0
        }, {
          label: t.lastLabel,
          data: t.data.last,
          borderColor: "var(--color-blue-a, #A8C5DA)",
          borderDash: [6, 4],
          backgroundColor: "transparent",
          tension: 0.4,
          borderWidth: 2.5,
          pointRadius: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              }
            }
          },
          y: {
            grid: {
              color: "var(--border-subtle)"
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              },
              callback: v => v + t.suffix
            }
          }
        }
      }
    });
  };
  React.useEffect(() => {
    buildChart(activeTab);
    return () => chartRef.current?.destroy();
  }, [activeTab]);
  const t = tabs[activeTab];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card s-chart-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-head"
  }, tabs.map((tab, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: tab.label
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    className: "s-card-sep"
  }), /*#__PURE__*/React.createElement("div", {
    className: i === activeTab ? "s-card-title" : "s-card-tab",
    onClick: () => setActiveTab(i),
    style: {
      cursor: "pointer"
    }
  }, tab.label))), /*#__PURE__*/React.createElement("div", {
    className: "s-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "s-legend"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-dot",
    style: {
      background: "var(--fg1)"
    }
  }), t.thisLabel, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-num"
  }, t.thisVal)), /*#__PURE__*/React.createElement("div", {
    className: "s-legend"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-dot",
    style: {
      background: "var(--color-blue-a, #A8C5DA)"
    }
  }), t.lastLabel, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-num"
  }, t.lastVal))), /*#__PURE__*/React.createElement("div", {
    className: "s-chart-canvas-wrap"
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: ref
  })));
}
window.RevenueChart = RevenueChart;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/RevenueChart.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/SalesDonut.jsx
try { (() => {
// SalesDonut.jsx — Donut with hover-to-show center percentage
// Updated: colors use CSS vars, hover shows % in center, no expand
function SalesDonut() {
  const [hoverIdx, setHoverIdx] = React.useState(-1);
  const ref = React.useRef(null);
  const chartRef = React.useRef(null);
  const values = [300.56, 135.18, 154.02, 48.96];
  const total = values.reduce((a, b) => a + b, 0);
  const colors = ["var(--fg1)", "var(--color-green-b, #BAEDBD)", "var(--color-indigo-a, #C6C7F8)", "var(--color-sky, #B1E3FF)"];
  React.useEffect(() => {
    if (!ref.current || !window.Chart) return;
    const ctx = ref.current.getContext("2d");
    chartRef.current = new window.Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Direct", "Affiliate", "Sponsored", "E-mail"],
        datasets: [{
          data: values,
          backgroundColor: colors,
          borderWidth: 0,
          spacing: 3
        }]
      },
      options: {
        cutout: "65%",
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            enabled: false
          }
        },
        onHover: (e, els) => setHoverIdx(els.length ? els[0].index : -1)
      }
    });
    return () => chartRef.current?.destroy();
  }, []);
  const pct = hoverIdx >= 0 ? (values[hoverIdx] / total * 100).toFixed(1) + "%" : "";
  const items = [{
    label: "Direct",
    value: "$300.56",
    c: colors[0]
  }, {
    label: "Affiliate",
    value: "$135.18",
    c: colors[1]
  }, {
    label: "Sponsored",
    value: "$154.02",
    c: colors[2]
  }, {
    label: "E-mail",
    value: "$48.96",
    c: colors[3]
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card s-card-narrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-title"
  }, "Total Sales"), /*#__PURE__*/React.createElement("div", {
    className: "s-donut-wrap",
    style: {
      height: 140,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: ref,
    style: {
      maxHeight: 140,
      maxWidth: 140
    }
  }), pct && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 14,
      fontWeight: 600,
      color: "var(--fg1)"
    }
  }, pct)), /*#__PURE__*/React.createElement("ul", {
    className: "s-legend-list"
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it.label
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-dot",
    style: {
      background: it.c
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "s-legend-label"
  }, it.label), /*#__PURE__*/React.createElement("span", {
    className: "s-legend-val"
  }, it.value)))));
}
window.SalesDonut = SalesDonut;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/SalesDonut.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/Sidebar.jsx
try { (() => {
// Sidebar.jsx — SnowUI dashboard left navigation
// Updated: collapsed mode (icon-only), favorites/recently tab switching, transition animation
function Sidebar({
  activeKey = "default",
  collapsed = false,
  onNavigate = () => {}
}) {
  const [favTab, setFavTab] = React.useState("favorites");
  const fav = ["Overview", "Projects"];
  const recent = ["Q3 review", "Marketing site"];
  const favItems = favTab === "favorites" ? fav : recent;
  const dash = [{
    key: "default",
    label: "Default",
    icon: "ChartPieSlice"
  }, {
    key: "ecommerce",
    label: "eCommerce",
    icon: "ShoppingBagOpen"
  }, {
    key: "projects",
    label: "Projects",
    icon: "FolderNotch"
  }, {
    key: "courses",
    label: "Online Courses",
    icon: "BookOpen"
  }];
  const pages = [{
    key: "profile",
    label: "User Profile",
    icon: "IdentificationBadge",
    expandable: true,
    children: ["Overview", "Projects", "Campaigns", "Documents", "Followers"]
  }, {
    key: "account",
    label: "Account",
    icon: "IdentificationCard"
  }, {
    key: "corporate",
    label: "Corporate",
    icon: "UsersThree"
  }, {
    key: "blog",
    label: "Blog",
    icon: "Notebook"
  }, {
    key: "social",
    label: "Social",
    icon: "ChatsCircle"
  }];
  const NavItem = ({
    item,
    expanded,
    active
  }) => /*#__PURE__*/React.createElement("div", {
    className: `s-nav-item ${active ? "is-active" : ""}`,
    onClick: () => onNavigate(item.key),
    title: collapsed ? item.label : undefined
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ph-${kebab(item.icon)}`,
    "aria-hidden": "true",
    style: collapsed ? {
      fontSize: 20
    } : undefined
  }), !collapsed && /*#__PURE__*/React.createElement("span", null, item.label), !collapsed && item.expandable ? /*#__PURE__*/React.createElement("i", {
    className: `ph ph-caret-${expanded ? "down" : "right"} caret`
  }) : null);

  // Collapsed mode: width 60px, icon-only nav, no labels, no favorites section
  // Expanded mode: width 212px, full labels, favorites/recently tabs
  // Transition: width 180ms ease-snap

  return /*#__PURE__*/React.createElement("aside", {
    className: "s-sidebar",
    style: {
      width: "100%",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-avatar",
    style: {
      backgroundImage: "url(../assets/avatars/byewind.png)"
    }
  }), !collapsed && /*#__PURE__*/React.createElement("span", {
    className: "s-brand-name"
  }, "ByeWind")), !collapsed && /*#__PURE__*/React.createElement("nav", {
    className: "s-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-tabs"
  }, /*#__PURE__*/React.createElement("span", {
    className: `s-tab ${favTab === "favorites" ? "is-active" : ""}`,
    onClick: () => setFavTab("favorites")
  }, "Favorites"), /*#__PURE__*/React.createElement("span", {
    className: `s-tab ${favTab === "recently" ? "is-active" : ""}`,
    onClick: () => setFavTab("recently")
  }, "Recently")), /*#__PURE__*/React.createElement("ul", {
    className: "s-list"
  }, favItems.map(f => /*#__PURE__*/React.createElement("li", {
    key: f,
    className: "s-leaf"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-bullet"
  }), /*#__PURE__*/React.createElement("span", null, f))))), /*#__PURE__*/React.createElement("nav", {
    className: "s-section"
  }, !collapsed && /*#__PURE__*/React.createElement("div", {
    className: "s-section-label"
  }, "Dashboards"), /*#__PURE__*/React.createElement("ul", {
    className: "s-list"
  }, dash.map(d => /*#__PURE__*/React.createElement("li", {
    key: d.key
  }, /*#__PURE__*/React.createElement(NavItem, {
    item: d,
    active: activeKey === d.key
  }))))), /*#__PURE__*/React.createElement("nav", {
    className: "s-section"
  }, !collapsed && /*#__PURE__*/React.createElement("div", {
    className: "s-section-label"
  }, "Pages"), /*#__PURE__*/React.createElement("ul", {
    className: "s-list"
  }, pages.map(p => /*#__PURE__*/React.createElement("li", {
    key: p.key
  }, /*#__PURE__*/React.createElement(NavItem, {
    item: p,
    expanded: p.key === "profile",
    active: activeKey === p.key
  }), !collapsed && p.expandable && p.key === "profile" ? /*#__PURE__*/React.createElement("ul", {
    className: "s-sublist"
  }, p.children.map((c, i) => /*#__PURE__*/React.createElement("li", {
    key: c,
    className: `s-sub ${i === 0 ? "is-active" : ""}`
  }, c))) : null)))));
}
function kebab(s) {
  return s.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
window.Sidebar = Sidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/Sidebar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/TableToolbar.jsx
try { (() => {
// TableToolbar.jsx — Table toolbar with add/filter/sort + search
// Spec class: .s-table-toolbar
function TableToolbar({
  onAdd,
  searchPlaceholder = "Search"
}) {
  // Layout:
  // - s-table-toolbar (flex row, gap 8, bg-canvas, border-bottom, top-rounded)
  // - Optional add button (s-icon-btn + ph-plus)
  // - Filter button (s-icon-btn + ph-funnel)
  // - Sort button (s-icon-btn + ph-arrows-down-up)
  // - Spacer
  // - Search input (s-search-sm variant — smaller, with border)

  return /*#__PURE__*/React.createElement("div", {
    className: "s-table-toolbar"
  }, onAdd && /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Add",
    onClick: onAdd
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-plus"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Filter"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-funnel"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Sort"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-arrows-down-up"
  })), /*#__PURE__*/React.createElement("span", {
    className: "s-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "s-search s-search-sm",
    style: {
      background: "var(--bg-page)",
      border: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-magnifying-glass",
    style: {
      fontSize: 14
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: searchPlaceholder,
    style: {
      fontSize: 12
    }
  })));
}
window.TableToolbar = TableToolbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/TableToolbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/TopProducts.jsx
try { (() => {
// TopProducts.jsx — Top selling products table
function TopProducts() {
  const rows = [{
    name: "ASOS Ridley High Waist",
    price: "$79.49",
    qty: 82,
    amount: "$6,518.18"
  }, {
    name: "Marco Lightweight Shirt",
    price: "$128.50",
    qty: 37,
    amount: "$4,754.50"
  }, {
    name: "Half Sleeve Shirt",
    price: "$39.99",
    qty: 64,
    amount: "$2,559.36"
  }, {
    name: "Lightweight Jacket",
    price: "$20.00",
    qty: 184,
    amount: "$3,680.00"
  }, {
    name: "Marco Shoes",
    price: "$79.49",
    qty: 64,
    amount: "$1,965.81"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-title",
    style: {
      marginBottom: 12
    }
  }, "Top Selling Products"), /*#__PURE__*/React.createElement("table", {
    className: "s-tbl"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Name"), /*#__PURE__*/React.createElement("th", null, "Price"), /*#__PURE__*/React.createElement("th", null, "Quantity"), /*#__PURE__*/React.createElement("th", null, "Amount"))), /*#__PURE__*/React.createElement("tbody", null, rows.map(r => /*#__PURE__*/React.createElement("tr", {
    key: r.name
  }, /*#__PURE__*/React.createElement("td", null, r.name), /*#__PURE__*/React.createElement("td", null, r.price), /*#__PURE__*/React.createElement("td", null, r.qty), /*#__PURE__*/React.createElement("td", null, r.amount))))));
}
window.TopProducts = TopProducts;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/TopProducts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/dashboard/components/Topbar.jsx
try { (() => {
// Topbar.jsx — SnowUI dashboard top bar
// Updated: sidebar toggle + star button on left, history button on right
function Topbar({
  title = "Default",
  onToggleSidebar = () => {},
  onToggleNotifications = () => {},
  onToggleTheme = () => {}
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "s-topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-tb-left"
  }, /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Toggle sidebar",
    onClick: onToggleSidebar
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-sidebar-simple"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Star"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-star"
  })), /*#__PURE__*/React.createElement("div", {
    className: "s-crumb"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-crumb-muted"
  }, "Dashboards"), /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-right s-crumb-sep"
  }), /*#__PURE__*/React.createElement("span", {
    className: "s-crumb-cur"
  }, title))), /*#__PURE__*/React.createElement("div", {
    className: "s-tb-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-search"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-magnifying-glass"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search"
  }), /*#__PURE__*/React.createElement("span", {
    className: "s-kbd"
  }, "\u2318/")), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Toggle theme",
    onClick: onToggleTheme
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-sun"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "History"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-clock-counter-clockwise"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Notifications",
    onClick: onToggleNotifications
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-bell"
  }))));
}
window.Topbar = Topbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/dashboard/components/Topbar.jsx", error: String((e && e.message) || e) }); }

// uploads/Pagination.jsx
try { (() => {
// Pagination.jsx — Page number buttons with left/right arrows
// Spec classes: .s-pager, .s-pg, .s-pg-arrow
function Pagination({
  current = 1,
  total = 5,
  onChange = () => {}
}) {
  // Layout:
  // - s-pager (flex, center-justified, gap 4, px 16, py 12)
  // - Left arrow: s-pg-arrow (CaretLeft), disabled when page === 1
  // - Page buttons: s-pg, active gets .is-active (bg-canvas, font-weight 600)
  // - Right arrow: s-pg-arrow (CaretRight), disabled when page === total

  const pages = Array.from({
    length: total
  }, (_, i) => i + 1);
  return /*#__PURE__*/React.createElement("div", {
    className: "s-pager"
  }, /*#__PURE__*/React.createElement("button", {
    className: "s-pg-arrow",
    disabled: current === 1,
    onClick: () => onChange(current - 1)
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-left"
  })), pages.map(p => /*#__PURE__*/React.createElement("span", {
    key: p,
    className: `s-pg ${p === current ? "is-active" : ""}`,
    onClick: () => onChange(p)
  }, p)), /*#__PURE__*/React.createElement("button", {
    className: "s-pg-arrow",
    disabled: current === total,
    onClick: () => onChange(current + 1)
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-right"
  })));
}
window.Pagination = Pagination;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Pagination.jsx", error: String((e && e.message) || e) }); }

// uploads/ProjectionsChart.jsx
try { (() => {
// ProjectionsChart.jsx — Grouped bar chart with rounded tops
// Updated: stacked → grouped, borderRadius 0 → [4,4,0,0]
function ProjectionsChart() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!ref.current || !window.Chart) return;
    const ctx = ref.current.getContext("2d");
    const chart = new window.Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: "Projection",
          data: [22, 28, 21, 28, 16, 22],
          backgroundColor: "var(--color-indigo-a, #C6C7F8)",
          borderRadius: {
            topLeft: 4,
            topRight: 4
          },
          barThickness: 18
        }, {
          label: "Actual",
          data: [18, 22, 17, 24, 12, 18],
          backgroundColor: "var(--color-blue-a, #A8C5DA)",
          borderRadius: {
            topLeft: 4,
            topRight: 4
          },
          barThickness: 18
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              }
            }
          },
          y: {
            grid: {
              color: "var(--border-subtle)"
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              },
              callback: v => v + "M"
            },
            beginAtZero: true,
            max: 30
          }
        }
      }
    });
    return () => chart.destroy();
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-title",
    style: {
      marginBottom: 12
    }
  }, "Projections vs Actuals"), /*#__PURE__*/React.createElement("div", {
    className: "s-chart-canvas-wrap",
    style: {
      height: 168
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: ref
  })));
}
window.ProjectionsChart = ProjectionsChart;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/ProjectionsChart.jsx", error: String((e && e.message) || e) }); }

// uploads/RevenueByLocation.jsx
try { (() => {
// RevenueByLocation.jsx — Map + city list with left accent border
// Updated: progress bars → left accent border style, hardcoded hex → CSS vars
function RevenueByLocation() {
  const items = [{
    city: "New York",
    num: "72K"
  }, {
    city: "San Francisco",
    num: "39K"
  }, {
    city: "Sydney",
    num: "25K"
  }, {
    city: "Singapore",
    num: "61K"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card s-card-narrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-title"
  }, "Revenue by Location"), /*#__PURE__*/React.createElement("div", {
    className: "s-map",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 220 110",
    width: "100%",
    preserveAspectRatio: "xMidYMid meet"
  }, /*#__PURE__*/React.createElement("g", {
    fill: "var(--color-blue-a, #A8C5DA)",
    opacity: "0.6"
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "40",
    cy: "40",
    rx: "28",
    ry: "14"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "110",
    cy: "36",
    rx: "36",
    ry: "18"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "170",
    cy: "44",
    rx: "22",
    ry: "11"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "50",
    cy: "78",
    rx: "14",
    ry: "10"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "118",
    cy: "80",
    rx: "20",
    ry: "9"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "180",
    cy: "84",
    rx: "14",
    ry: "10"
  })), /*#__PURE__*/React.createElement("g", {
    fill: "var(--fg1)"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "48",
    cy: "40",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "40",
    cy: "46",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "170",
    cy: "86",
    r: "2.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "180",
    cy: "78",
    r: "2.5"
  })))), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it.city,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      borderLeft: "3px solid var(--color-blue-a, #A8C5DA)",
      paddingLeft: 8,
      paddingTop: 2,
      paddingBottom: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 12px/18px var(--font-sans)",
      color: "var(--fg1)"
    }
  }, it.city), /*#__PURE__*/React.createElement("span", {
    style: {
      font: "400 12px/18px var(--font-sans)",
      color: "var(--fg1)",
      marginLeft: "auto",
      fontVariantNumeric: "tabular-nums"
    }
  }, it.num)))));
}
window.RevenueByLocation = RevenueByLocation;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/RevenueByLocation.jsx", error: String((e && e.message) || e) }); }

// uploads/RevenueChart.jsx
try { (() => {
// RevenueChart.jsx — Line chart with switchable tabs
// Updated: tabs are now interactive, colors use CSS vars
function RevenueChart() {
  const [activeTab, setActiveTab] = React.useState(0);
  const ref = React.useRef(null);
  const chartRef = React.useRef(null);
  const tabs = [{
    label: "Total Users",
    thisLabel: "This year",
    lastLabel: "Last year",
    thisVal: "$58,211",
    lastVal: "$68,768",
    data: {
      this: [12, 18, 12, 16, 21, 32],
      last: [10, 16, 18, 12, 14, 20]
    },
    suffix: "M"
  }, {
    label: "Total Projects",
    thisLabel: "Active",
    lastLabel: "Completed",
    thisVal: "96",
    lastVal: "76",
    data: {
      this: [8, 14, 10, 20, 18, 26],
      last: [6, 10, 14, 16, 12, 18]
    },
    suffix: "M"
  }, {
    label: "Operating Status",
    thisLabel: "Uptime",
    lastLabel: "Target",
    thisVal: "99%",
    lastVal: "93%",
    data: {
      this: [95, 92, 88, 96, 94, 99],
      last: [88, 90, 85, 91, 89, 93]
    },
    suffix: "%"
  }];
  const buildChart = tabIdx => {
    if (!ref.current || !window.Chart) return;
    chartRef.current?.destroy();
    const t = tabs[tabIdx];
    const ctx = ref.current.getContext("2d");
    chartRef.current = new window.Chart(ctx, {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: t.thisLabel,
          data: t.data.this,
          borderColor: "var(--fg1)",
          backgroundColor: "transparent",
          tension: 0.4,
          borderWidth: 2.5,
          pointRadius: 0
        }, {
          label: t.lastLabel,
          data: t.data.last,
          borderColor: "var(--color-blue-a, #A8C5DA)",
          borderDash: [6, 4],
          backgroundColor: "transparent",
          tension: 0.4,
          borderWidth: 2.5,
          pointRadius: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              }
            }
          },
          y: {
            grid: {
              color: "var(--border-subtle)"
            },
            ticks: {
              color: "var(--fg3)",
              font: {
                family: "Pretendard",
                size: 12
              },
              callback: v => v + t.suffix
            }
          }
        }
      }
    });
  };
  React.useEffect(() => {
    buildChart(activeTab);
    return () => chartRef.current?.destroy();
  }, [activeTab]);
  const t = tabs[activeTab];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card s-chart-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-head"
  }, tabs.map((tab, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: tab.label
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    className: "s-card-sep"
  }), /*#__PURE__*/React.createElement("div", {
    className: i === activeTab ? "s-card-title" : "s-card-tab",
    onClick: () => setActiveTab(i),
    style: {
      cursor: "pointer"
    }
  }, tab.label))), /*#__PURE__*/React.createElement("div", {
    className: "s-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "s-legend"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-dot",
    style: {
      background: "var(--fg1)"
    }
  }), t.thisLabel, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-num"
  }, t.thisVal)), /*#__PURE__*/React.createElement("div", {
    className: "s-legend"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-dot",
    style: {
      background: "var(--color-blue-a, #A8C5DA)"
    }
  }), t.lastLabel, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-num"
  }, t.lastVal))), /*#__PURE__*/React.createElement("div", {
    className: "s-chart-canvas-wrap"
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: ref
  })));
}
window.RevenueChart = RevenueChart;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/RevenueChart.jsx", error: String((e && e.message) || e) }); }

// uploads/SalesDonut.jsx
try { (() => {
// SalesDonut.jsx — Donut with hover-to-show center percentage
// Updated: colors use CSS vars, hover shows % in center, no expand
function SalesDonut() {
  const [hoverIdx, setHoverIdx] = React.useState(-1);
  const ref = React.useRef(null);
  const chartRef = React.useRef(null);
  const values = [300.56, 135.18, 154.02, 48.96];
  const total = values.reduce((a, b) => a + b, 0);
  const colors = ["var(--fg1)", "var(--color-green-b, #BAEDBD)", "var(--color-indigo-a, #C6C7F8)", "var(--color-sky, #B1E3FF)"];
  React.useEffect(() => {
    if (!ref.current || !window.Chart) return;
    const ctx = ref.current.getContext("2d");
    chartRef.current = new window.Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Direct", "Affiliate", "Sponsored", "E-mail"],
        datasets: [{
          data: values,
          backgroundColor: colors,
          borderWidth: 0,
          spacing: 3
        }]
      },
      options: {
        cutout: "65%",
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            enabled: false
          }
        },
        onHover: (e, els) => setHoverIdx(els.length ? els[0].index : -1)
      }
    });
    return () => chartRef.current?.destroy();
  }, []);
  const pct = hoverIdx >= 0 ? (values[hoverIdx] / total * 100).toFixed(1) + "%" : "";
  const items = [{
    label: "Direct",
    value: "$300.56",
    c: colors[0]
  }, {
    label: "Affiliate",
    value: "$135.18",
    c: colors[1]
  }, {
    label: "Sponsored",
    value: "$154.02",
    c: colors[2]
  }, {
    label: "E-mail",
    value: "$48.96",
    c: colors[3]
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "s-card s-card-narrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-card-title"
  }, "Total Sales"), /*#__PURE__*/React.createElement("div", {
    className: "s-donut-wrap",
    style: {
      height: 140,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: ref,
    style: {
      maxHeight: 140,
      maxWidth: 140
    }
  }), pct && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 14,
      fontWeight: 600,
      color: "var(--fg1)"
    }
  }, pct)), /*#__PURE__*/React.createElement("ul", {
    className: "s-legend-list"
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it.label
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-legend-dot",
    style: {
      background: it.c
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "s-legend-label"
  }, it.label), /*#__PURE__*/React.createElement("span", {
    className: "s-legend-val"
  }, it.value)))));
}
window.SalesDonut = SalesDonut;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/SalesDonut.jsx", error: String((e && e.message) || e) }); }

// uploads/Sidebar.jsx
try { (() => {
// Sidebar.jsx — SnowUI dashboard left navigation
// Updated: collapsed mode (icon-only), favorites/recently tab switching, transition animation
function Sidebar({
  activeKey = "default",
  collapsed = false,
  onNavigate = () => {}
}) {
  const [favTab, setFavTab] = React.useState("favorites");
  const fav = ["Overview", "Projects"];
  const recent = ["Q3 review", "Marketing site"];
  const favItems = favTab === "favorites" ? fav : recent;
  const dash = [{
    key: "default",
    label: "Default",
    icon: "ChartPieSlice"
  }, {
    key: "ecommerce",
    label: "eCommerce",
    icon: "ShoppingBagOpen"
  }, {
    key: "projects",
    label: "Projects",
    icon: "FolderNotch"
  }, {
    key: "courses",
    label: "Online Courses",
    icon: "BookOpen"
  }];
  const pages = [{
    key: "profile",
    label: "User Profile",
    icon: "IdentificationBadge",
    expandable: true,
    children: ["Overview", "Projects", "Campaigns", "Documents", "Followers"]
  }, {
    key: "account",
    label: "Account",
    icon: "IdentificationCard"
  }, {
    key: "corporate",
    label: "Corporate",
    icon: "UsersThree"
  }, {
    key: "blog",
    label: "Blog",
    icon: "Notebook"
  }, {
    key: "social",
    label: "Social",
    icon: "ChatsCircle"
  }];
  const NavItem = ({
    item,
    expanded,
    active
  }) => /*#__PURE__*/React.createElement("div", {
    className: `s-nav-item ${active ? "is-active" : ""}`,
    onClick: () => onNavigate(item.key),
    title: collapsed ? item.label : undefined
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ph-${kebab(item.icon)}`,
    "aria-hidden": "true",
    style: collapsed ? {
      fontSize: 20
    } : undefined
  }), !collapsed && /*#__PURE__*/React.createElement("span", null, item.label), !collapsed && item.expandable ? /*#__PURE__*/React.createElement("i", {
    className: `ph ph-caret-${expanded ? "down" : "right"} caret`
  }) : null);

  // Collapsed mode: width 60px, icon-only nav, no labels, no favorites section
  // Expanded mode: width 212px, full labels, favorites/recently tabs
  // Transition: width 180ms ease-snap

  return /*#__PURE__*/React.createElement("aside", {
    className: "s-sidebar",
    style: {
      width: collapsed ? 60 : 212,
      transition: "width 180ms cubic-bezier(0.2,0.8,0.2,1)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-brand"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-avatar",
    style: {
      backgroundImage: "url(../assets/avatars/byewind.png)"
    }
  }), !collapsed && /*#__PURE__*/React.createElement("span", {
    className: "s-brand-name"
  }, "ByeWind")), !collapsed && /*#__PURE__*/React.createElement("nav", {
    className: "s-section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-tabs"
  }, /*#__PURE__*/React.createElement("span", {
    className: `s-tab ${favTab === "favorites" ? "is-active" : ""}`,
    onClick: () => setFavTab("favorites")
  }, "Favorites"), /*#__PURE__*/React.createElement("span", {
    className: `s-tab ${favTab === "recently" ? "is-active" : ""}`,
    onClick: () => setFavTab("recently")
  }, "Recently")), /*#__PURE__*/React.createElement("ul", {
    className: "s-list"
  }, favItems.map(f => /*#__PURE__*/React.createElement("li", {
    key: f,
    className: "s-leaf"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-bullet"
  }), /*#__PURE__*/React.createElement("span", null, f))))), /*#__PURE__*/React.createElement("nav", {
    className: "s-section"
  }, !collapsed && /*#__PURE__*/React.createElement("div", {
    className: "s-section-label"
  }, "Dashboards"), /*#__PURE__*/React.createElement("ul", {
    className: "s-list"
  }, dash.map(d => /*#__PURE__*/React.createElement("li", {
    key: d.key
  }, /*#__PURE__*/React.createElement(NavItem, {
    item: d,
    active: activeKey === d.key
  }))))), /*#__PURE__*/React.createElement("nav", {
    className: "s-section"
  }, !collapsed && /*#__PURE__*/React.createElement("div", {
    className: "s-section-label"
  }, "Pages"), /*#__PURE__*/React.createElement("ul", {
    className: "s-list"
  }, pages.map(p => /*#__PURE__*/React.createElement("li", {
    key: p.key
  }, /*#__PURE__*/React.createElement(NavItem, {
    item: p,
    expanded: p.key === "profile",
    active: activeKey === p.key
  }), !collapsed && p.expandable && p.key === "profile" ? /*#__PURE__*/React.createElement("ul", {
    className: "s-sublist"
  }, p.children.map((c, i) => /*#__PURE__*/React.createElement("li", {
    key: c,
    className: `s-sub ${i === 0 ? "is-active" : ""}`
  }, c))) : null)))));
}
function kebab(s) {
  return s.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
window.Sidebar = Sidebar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Sidebar.jsx", error: String((e && e.message) || e) }); }

// uploads/TableToolbar.jsx
try { (() => {
// TableToolbar.jsx — Table toolbar with add/filter/sort + search
// Spec class: .s-table-toolbar
function TableToolbar({
  onAdd,
  searchPlaceholder = "Search"
}) {
  // Layout:
  // - s-table-toolbar (flex row, gap 8, bg-canvas, border-bottom, top-rounded)
  // - Optional add button (s-icon-btn + ph-plus)
  // - Filter button (s-icon-btn + ph-funnel)
  // - Sort button (s-icon-btn + ph-arrows-down-up)
  // - Spacer
  // - Search input (s-search-sm variant — smaller, with border)

  return /*#__PURE__*/React.createElement("div", {
    className: "s-table-toolbar"
  }, onAdd && /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Add",
    onClick: onAdd
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-plus"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Filter"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-funnel"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Sort"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-arrows-down-up"
  })), /*#__PURE__*/React.createElement("span", {
    className: "s-spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "s-search s-search-sm",
    style: {
      background: "var(--bg-page)",
      border: "1px solid var(--border-default)"
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-magnifying-glass",
    style: {
      fontSize: 14
    }
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: searchPlaceholder,
    style: {
      fontSize: 12
    }
  })));
}
window.TableToolbar = TableToolbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/TableToolbar.jsx", error: String((e && e.message) || e) }); }

// uploads/Topbar.jsx
try { (() => {
// Topbar.jsx — SnowUI dashboard top bar
// Updated: sidebar toggle + star button on left, history button on right
function Topbar({
  title = "Default",
  onToggleSidebar = () => {},
  onToggleNotifications = () => {},
  onToggleTheme = () => {}
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "s-topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-tb-left"
  }, /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Toggle sidebar",
    onClick: onToggleSidebar
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-sidebar-simple"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Star"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-star"
  })), /*#__PURE__*/React.createElement("div", {
    className: "s-crumb"
  }, /*#__PURE__*/React.createElement("span", {
    className: "s-crumb-muted"
  }, "Dashboards"), /*#__PURE__*/React.createElement("i", {
    className: "ph ph-caret-right s-crumb-sep"
  }), /*#__PURE__*/React.createElement("span", {
    className: "s-crumb-cur"
  }, title))), /*#__PURE__*/React.createElement("div", {
    className: "s-tb-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "s-search"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-magnifying-glass"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search"
  }), /*#__PURE__*/React.createElement("span", {
    className: "s-kbd"
  }, "\u2318/")), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Toggle theme",
    onClick: onToggleTheme
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-sun"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "History"
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-clock-counter-clockwise"
  })), /*#__PURE__*/React.createElement("button", {
    className: "s-icon-btn",
    "aria-label": "Notifications",
    onClick: onToggleNotifications
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-bell"
  }))));
}
window.Topbar = Topbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Topbar.jsx", error: String((e && e.message) || e) }); }

})();
