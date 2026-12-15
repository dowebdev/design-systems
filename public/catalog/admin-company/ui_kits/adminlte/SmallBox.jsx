// SmallBox.jsx — KPI tile (.small-box)
export function SmallBox({ value, label, color = "info", icon, suffix }) {
  const bg = { info: "var(--info)", success: "var(--success)", warning: "var(--warning)", danger: "var(--danger)", primary: "var(--primary)" }[color];
  const isLight = color === "warning";
  return (
    <div className="small-box" style={{ background: bg, color: isLight ? "var(--text-heading)" : "var(--white)" }}>
      <div className="small-box-inner">
        <h3>{value}{suffix && <sup>{suffix}</sup>}</h3>
        <p>{label}</p>
      </div>
      {icon && <div className="small-box-icon"><i className={icon}></i></div>}
      <a className="small-box-footer" style={{ background: isLight ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.1)" }}>
        More info <i className="fas fa-arrow-circle-right"></i>
      </a>
    </div>
  );
}
