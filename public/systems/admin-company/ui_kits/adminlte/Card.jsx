// Card.jsx
export function Card({ title, accent, tools = true, children, footer }) {
  const accentColor = { primary: "var(--primary)", success: "var(--success)", info: "var(--info)", warning: "var(--warning)", danger: "var(--danger)" }[accent];
  return (
    <div className="card" style={accentColor ? { borderTop: `3px solid ${accentColor}` } : {}}>
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        {tools && (
          <div className="card-tools">
            <button><i className="fas fa-minus"></i></button>
            <button><i className="fas fa-times"></i></button>
          </div>
        )}
      </div>
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}
