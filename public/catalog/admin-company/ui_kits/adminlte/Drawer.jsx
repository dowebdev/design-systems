// Drawer.jsx — right-side drawer for forms (AdminLTE admin theme)
// Field count ≥ 7 → use a drawer (720px) instead of a modal.
export function Drawer({
  open = false,
  title,
  width = 720,
  onClose,
  children,
  footer,
  destroyOnClose = true,
}) {
  const overlayStyle = {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
    opacity: open ? 1 : 0, transition: "opacity .25s ease",
    pointerEvents: open ? "auto" : "none", zIndex: 1040,
  };
  const panelStyle = {
    position: "fixed", top: 0, right: 0, height: "100%",
    width: typeof width === "number" ? width + "px" : width,
    maxWidth: "100%", background: "var(--content-bg, #fff)",
    boxShadow: "0 14px 28px rgba(0,0,0,.25), 0 10px 10px rgba(0,0,0,.22)",
    transform: open ? "translateX(0)" : "translateX(100%)",
    transition: "transform .25s ease", zIndex: 1041,
    display: "flex", flexDirection: "column", fontFamily: "var(--font-body)",
  };
  const showBody = open || !destroyOnClose;

  return (
    <React.Fragment>
      <div style={overlayStyle} onClick={onClose}></div>
      <div style={panelStyle} role="dialog" aria-modal="true" aria-hidden={!open}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid var(--border-color, #dee2e6)" }}>
          <h3 style={{ margin: 0, fontSize: "var(--fs-h3, 1.125rem)", fontWeight: 600, color: "var(--text-heading, #1f2d3d)" }}>{title}</h3>
          <button onClick={onClose} aria-label="Close" style={{ background: "transparent", border: 0, fontSize: 18, lineHeight: 1, color: "var(--text-muted, #6c757d)", cursor: "pointer", padding: 4 }}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div style={{ padding: 20, overflowY: "auto", flex: 1 }}>
          {showBody ? children : null}
        </div>
        {footer && (
          <div style={{ padding: "12px 20px", borderTop: "1px solid var(--border-color, #dee2e6)", display: "flex", justifyContent: "flex-end", gap: 8 }}>
            {footer}
          </div>
        )}
      </div>
    </React.Fragment>
  );
}
