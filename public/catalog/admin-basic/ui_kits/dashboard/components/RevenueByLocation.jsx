// RevenueByLocation.jsx — Map + city list with left accent border
// Updated: progress bars → left accent border style, hardcoded hex → CSS vars
function RevenueByLocation() {
  const items = [
    { city: "New York", num: "72K" },
    { city: "San Francisco", num: "39K" },
    { city: "Sydney", num: "25K" },
    { city: "Singapore", num: "61K" },
  ];
  return (
    <div className="s-card s-card-narrow">
      <div className="s-card-title">Revenue by Location</div>
      <div className="s-map" aria-hidden="true">
        <svg viewBox="0 0 220 110" width="100%" preserveAspectRatio="xMidYMid meet">
          <g fill="var(--color-blue-a, #A8C5DA)" opacity="0.6">
            <ellipse cx="40" cy="40" rx="28" ry="14"/>
            <ellipse cx="110" cy="36" rx="36" ry="18"/>
            <ellipse cx="170" cy="44" rx="22" ry="11"/>
            <ellipse cx="50" cy="78" rx="14" ry="10"/>
            <ellipse cx="118" cy="80" rx="20" ry="9"/>
            <ellipse cx="180" cy="84" rx="14" ry="10"/>
          </g>
          <g fill="var(--fg1)">
            <circle cx="48" cy="40" r="2.5"/>
            <circle cx="40" cy="46" r="2.5"/>
            <circle cx="170" cy="86" r="2.5"/>
            <circle cx="180" cy="78" r="2.5"/>
          </g>
        </svg>
      </div>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((it) => (
          <li key={it.city} style={{ display: "flex", alignItems: "center", gap: 8, borderLeft: "3px solid var(--color-blue-a, #A8C5DA)", paddingLeft: 8, paddingTop: 2, paddingBottom: 2 }}>
            <span style={{ font: "400 12px/18px var(--font-sans)", color: "var(--fg1)" }}>{it.city}</span>
            <span style={{ font: "400 12px/18px var(--font-sans)", color: "var(--fg1)", marginLeft: "auto", fontVariantNumeric: "tabular-nums" }}>{it.num}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

window.RevenueByLocation = RevenueByLocation;
