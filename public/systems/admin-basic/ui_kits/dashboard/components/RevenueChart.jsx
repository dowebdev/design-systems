// RevenueChart.jsx — Line chart with switchable tabs
// Updated: tabs are now interactive, colors use CSS vars
function RevenueChart() {
  const [activeTab, setActiveTab] = React.useState(0);
  const ref = React.useRef(null);
  const chartRef = React.useRef(null);

  const tabs = [
    { label: "Total Users",      thisLabel: "This year", lastLabel: "Last year", thisVal: "$58,211", lastVal: "$68,768",
      data: { this: [12,18,12,16,21,32], last: [10,16,18,12,14,20] }, suffix: "M" },
    { label: "Total Projects",   thisLabel: "Active", lastLabel: "Completed", thisVal: "96", lastVal: "76",
      data: { this: [8,14,10,20,18,26], last: [6,10,14,16,12,18] }, suffix: "M" },
    { label: "Operating Status", thisLabel: "Uptime", lastLabel: "Target", thisVal: "99%", lastVal: "93%",
      data: { this: [95,92,88,96,94,99], last: [88,90,85,91,89,93] }, suffix: "%" },
  ];

  const buildChart = (tabIdx) => {
    if (!ref.current || !window.Chart) return;
    chartRef.current?.destroy();
    const t = tabs[tabIdx];
    const ctx = ref.current.getContext("2d");
    chartRef.current = new window.Chart(ctx, {
      type: "line",
      data: {
        labels: ["Jan","Feb","Mar","Apr","May","Jun"],
        datasets: [
          { label: t.thisLabel, data: t.data.this, borderColor: "var(--fg1)", backgroundColor: "transparent", tension: 0.4, borderWidth: 2.5, pointRadius: 0 },
          { label: t.lastLabel, data: t.data.last, borderColor: "var(--color-blue-a, #A8C5DA)", borderDash: [6,4], backgroundColor: "transparent", tension: 0.4, borderWidth: 2.5, pointRadius: 0 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: "var(--fg3)", font: { family: "Pretendard", size: 12 } } },
          y: { grid: { color: "var(--border-subtle)" }, ticks: { color: "var(--fg3)", font: { family: "Pretendard", size: 12 }, callback: (v) => v + t.suffix } },
        },
      },
    });
  };

  React.useEffect(() => { buildChart(activeTab); return () => chartRef.current?.destroy(); }, [activeTab]);

  const t = tabs[activeTab];
  return (
    <div className="s-card s-chart-card">
      <div className="s-card-head">
        {tabs.map((tab, i) => (
          <React.Fragment key={tab.label}>
            {i > 0 && <div className="s-card-sep"></div>}
            <div
              className={i === activeTab ? "s-card-title" : "s-card-tab"}
              onClick={() => setActiveTab(i)}
              style={{ cursor: "pointer" }}
            >{tab.label}</div>
          </React.Fragment>
        ))}
        <div className="s-spacer"></div>
        <div className="s-legend"><span className="s-legend-dot" style={{ background: "var(--fg1)" }}></span>{t.thisLabel}<span className="s-legend-num">{t.thisVal}</span></div>
        <div className="s-legend"><span className="s-legend-dot" style={{ background: "var(--color-blue-a, #A8C5DA)" }}></span>{t.lastLabel}<span className="s-legend-num">{t.lastVal}</span></div>
      </div>
      <div className="s-chart-canvas-wrap"><canvas ref={ref}></canvas></div>
    </div>
  );
}

window.RevenueChart = RevenueChart;
