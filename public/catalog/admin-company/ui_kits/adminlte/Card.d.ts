import type { ReactNode } from "react";

export interface CardProps {
  title?: ReactNode;
  /** Adds a 3px colored top border. */
  accent?: "primary" | "success" | "info" | "warning" | "danger";
  /** Show the collapse/close tool buttons in the header. */
  tools?: boolean;
  children?: ReactNode;
  footer?: ReactNode;
}

/** AdminLTE card with optional accent top border and footer. */
export function Card(props: CardProps): JSX.Element;
