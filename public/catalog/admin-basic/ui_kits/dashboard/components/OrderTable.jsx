// OrderTable.jsx — order list page
function OrderTable() {
  const rows = [
    { id: "#CM9801", who: "byewind",     name: "ByeWind",        project: "Landing Page",       addr: "Meadow Lane Oakland",     date: "Just now",           status: "In Progress", color: "#8A8CD9" },
    { id: "#CM9802", who: "female-14",   name: "Natali Craig",   project: "CRM Admin pages",    addr: "Larry San Francisco",     date: "A minute ago",       status: "Complete",    color: "#4AA785" },
    { id: "#CM9803", who: "2c391577d6d0",name: "Drew Cano",      project: "Client Project",     addr: "Bagwell Avenue Ocala",    date: "1 hour ago",         status: "Pending",     color: "#59A8D4" },
    { id: "#CM9804", who: "3bcd9f279d06",name: "Orlando Diggs",  project: "Admin Dashboard",    addr: "Washburn Baton Rouge",    date: "Yesterday",          status: "Approved",    color: "#FFC555" },
    { id: "#CM9805", who: "4f050c9b8fef",name: "Andi Lane",      project: "App Landing Page",   addr: "Nest Lane Olivette",      date: "Feb 2, 2026",        status: "Rejected",    color: "rgba(28,28,28,0.4)" },
    { id: "#CM9806", who: "6b523fbe7c6e",name: "Kate Morrison",  project: "EditorX template",   addr: "Wheeler Ridge Tulsa",     date: "Feb 1, 2026",        status: "In Progress", color: "#8A8CD9" },
    { id: "#CM9807", who: "6ba83ceb607a",name: "Koray Okumus",   project: "Mobile App",         addr: "Round Table Avenue",      date: "Jan 31, 2026",       status: "Complete",    color: "#4AA785" },
  ];

  const [sel, setSel] = React.useState(new Set());
  const toggle = (id) => {
    const n = new Set(sel);
    n.has(id) ? n.delete(id) : n.add(id);
    setSel(n);
  };

  return (
    <div className="s-card" style={{ padding: 0 }}>
      <div className="s-toolbar">
        <button className="s-icon-btn"><i className="ph ph-plus"></i></button>
        <button className="s-icon-btn"><i className="ph ph-funnel"></i></button>
        <button className="s-icon-btn"><i className="ph ph-arrows-down-up"></i></button>
        <div className="s-spacer"></div>
        <div className="s-search s-search-sm">
          <i className="ph ph-magnifying-glass"></i>
          <input placeholder="Search" />
        </div>
      </div>
      <table className="s-tbl s-tbl-orders">
        <thead>
          <tr>
            <th style={{ width: 32 }}><span className="s-checkbox" /></th>
            <th>Order ID</th><th>User</th><th>Project</th><th>Address</th><th>Date</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={sel.has(r.id) ? "is-sel" : ""}>
              <td><span className={`s-checkbox ${sel.has(r.id) ? "is-on" : ""}`} onClick={() => toggle(r.id)} /></td>
              <td>{r.id}</td>
              <td><span className="s-name-cell"><span className="s-rail-av" style={{ backgroundImage: `url(../../assets/avatars/${r.who}.png)` }} />{r.name}</span></td>
              <td>{r.project}</td>
              <td>{r.addr}</td>
              <td><span className="s-date-cell"><i className="ph ph-calendar-blank"></i>{r.date}</span></td>
              <td><span className="s-status"><span className="s-dot" style={{ background: r.color }} /><span style={{ color: r.color }}>{r.status}</span></span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="s-pager">
        <button className="s-pg-arrow"><i className="ph ph-caret-left"></i></button>
        <span className="s-pg is-active">1</span>
        <span className="s-pg">2</span>
        <span className="s-pg">3</span>
        <span className="s-pg">4</span>
        <span className="s-pg">5</span>
        <button className="s-pg-arrow"><i className="ph ph-caret-right"></i></button>
      </div>
    </div>
  );
}

window.OrderTable = OrderTable;
