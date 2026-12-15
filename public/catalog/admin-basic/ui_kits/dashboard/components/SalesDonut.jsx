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
        labels: ["Direct","Affiliate","Sponsored","E-mail"],
        datasets: [{ data: values, backgroundColor: colors, borderWidth: 0, spacing: 3 }],
      },
      options: {
        cutout: "65%",
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false },
        },
        onHover: (e, els) => setHoverIdx(els.length ? els[0].index : -1),
      },
    });
    return () => chartRef.current?.destroy();
  }, []);

  const pct = hoverIdx >= 0 ? ((values[hoverIdx] / total) * 100).toFixed(1) + "%" : "";

  const items = [
    { label: "Direct",    value: "$300.56", c: colors[0] },
    { label: "Affiliate", value: "$135.18", c: colors[1] },
    { label: "Sponsored", value: "$154.02", c: colors[2] },
    { label: "E-mail",    value: "$48.96",  c: colors[3] },
  ];
  return (
    <div className="s-card s-card-narrow">
      <div className="s-card-title">Total Sales</div>
      <div className="s-donut-wrap" style={{ height: 140, position: "relative" }}>
        <canvas ref={ref} style={{ maxHeight: 140, maxWidth: 140 }}></canvas>
        {pct && <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, color: "var(--fg1)" }}>{pct}</span>}
      </div>
      <ul className="s-legend-list">
        {items.map((it) => (
          <li key={it.label}>
            <span className="s-legend-dot" style={{ background: it.c }}></span>
            <span className="s-legend-label">{it.label}</span>
            <span className="s-legend-val">{it.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

window.SalesDonut = SalesDonut;
