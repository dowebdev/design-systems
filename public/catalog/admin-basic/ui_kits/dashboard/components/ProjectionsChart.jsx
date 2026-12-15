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
        labels: ["Jan","Feb","Mar","Apr","May","Jun"],
        datasets: [
          { label: "Projection", data: [22,28,21,28,16,22], backgroundColor: "var(--color-indigo-a, #C6C7F8)", borderRadius: { topLeft: 4, topRight: 4 }, barThickness: 18 },
          { label: "Actual",     data: [18,22,17,24,12,18], backgroundColor: "var(--color-blue-a, #A8C5DA)", borderRadius: { topLeft: 4, topRight: 4 }, barThickness: 18 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: "var(--fg3)", font: { family: "Pretendard", size: 12 } } },
          y: { grid: { color: "var(--border-subtle)" }, ticks: { color: "var(--fg3)", font: { family: "Pretendard", size: 12 }, callback: (v) => v + "M" }, beginAtZero: true, max: 30 },
        },
      },
    });
    return () => chart.destroy();
  }, []);
  return (
    <div className="s-card">
      <div className="s-card-title" style={{ marginBottom: 12 }}>Projections vs Actuals</div>
      <div className="s-chart-canvas-wrap" style={{ height: 168 }}><canvas ref={ref}></canvas></div>
    </div>
  );
}

window.ProjectionsChart = ProjectionsChart;
