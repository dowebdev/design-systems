import type { ReactNode } from "react";

export interface ButtonProps {
  variant?: "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "light" | "dark";
  outline?: boolean;
  size?: "lg" | "sm" | "xs";
  block?: boolean;
  children?: ReactNode;
  /** Font Awesome class, e.g. "fas fa-plus" */
  icon?: string;
  onClick?: () => void;
}

/** Bootstrap 4 + AdminLTE button. */
export function Button(props: ButtonProps): JSX.Element;
