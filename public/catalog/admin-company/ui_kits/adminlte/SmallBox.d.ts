import type { ReactNode } from "react";

export interface SmallBoxProps {
  value: ReactNode;
  label: ReactNode;
  color?: "info" | "success" | "warning" | "danger" | "primary";
  /** Font Awesome class, e.g. "fas fa-shopping-cart" */
  icon?: string;
  /** Superscript suffix rendered after the value, e.g. "%". */
  suffix?: string;
}

/** AdminLTE small-box KPI tile. */
export function SmallBox(props: SmallBoxProps): JSX.Element;
