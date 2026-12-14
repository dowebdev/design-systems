// MetricCards.jsx — hero metric cards (4-up)
// Backgrounds use --card-bg-a / --card-bg-b so they flip cleanly in dark mode.
// Text uses --card-fg / --card-fg-sub / --card-fg-muted.
function MetricCards() {
  const cards = [
    { label: "Customers", value: "3,781", delta: "+11.01%", up: true,  bg: "var(--card-bg-a)" },
    { label: "Orders",    value: "1,219", delta: "−0.03%", up: false, bg: "var(--card-bg-b)" },
    { label: "Revenue",   value: "$695",  delta: "+15.03%", up: true, bg: "var(--card-bg-b)" },
    { label: "Growth",    value: "30.1%", delta: "+6.08%",  up: true, bg: "var(--card-bg-a)" },
  ];
  return (
    <div className="s-metrics">
      {cards.map((c) => (
        <div key={c.label} className="s-metric" style={{ background: c.bg }}>
          <div className="s-metric-label" style={{ color: "var(--card-fg)" }}>{c.label}</div>
          <div className="s-metric-row">
            <div className="s-metric-value" style={{ color: "var(--card-fg)" }}>{c.value}</div>
            <div
              className={`s-metric-delta ${c.up ? "up" : "down"}`}
              style={{ color: c.up ? "var(--card-fg-sub)" : "var(--card-fg-muted)" }}
            >
              {c.delta}<i className={`ph ph-trend-${c.up ? "up" : "down"}`}></i>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

window.MetricCards = MetricCards;
