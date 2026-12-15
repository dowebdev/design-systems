// Button.jsx — Bootstrap 4 + AdminLTE button system
export function Button({ variant = "primary", outline = false, size, block, children, icon, onClick }) {
  const colorMap = {
    primary: "var(--primary)", secondary: "var(--secondary)", success: "var(--success)",
    info: "var(--info)", warning: "var(--warning)", danger: "var(--danger)",
    light: "var(--light)", dark: "var(--dark)",
  };
  const c = colorMap[variant];
  const isLight = variant === "warning" || variant === "light";
  const sizeStyle = {
    lg: { padding: "0.5rem 1rem", fontSize: "var(--fs-lg)", borderRadius: "var(--radius-lg)" },
    sm: { padding: "var(--btn-padding-sm)", fontSize: "var(--btn-font-size-sm)", borderRadius: "var(--btn-radius-sm)" },
    xs: { padding: "0.125rem 0.375rem", fontSize: "var(--fs-xs)", borderRadius: "var(--btn-radius-sm)" },
  }[size] || { padding: "var(--btn-padding)", fontSize: "var(--btn-font-size)", borderRadius: "var(--btn-radius)" };

  const style = outline
    ? { background: "transparent", color: c, border: `1px solid ${c}`, ...sizeStyle }
    : { background: c, color: isLight ? "var(--text-heading)" : "var(--white)", border: `1px solid ${c}`, ...sizeStyle };

  return (
    <button
      onClick={onClick}
      style={{ display: block ? "block" : "inline-block", width: block ? "100%" : "auto", lineHeight: 1.5, fontFamily: "inherit", cursor: "pointer", ...style }}
    >
      {icon && <i className={icon} style={{ marginRight: 6 }}></i>}{children}
    </button>
  );
}
