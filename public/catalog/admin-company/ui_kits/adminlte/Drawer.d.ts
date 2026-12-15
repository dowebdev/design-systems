import type { ReactNode } from "react";

export interface DrawerProps {
  /** Whether the drawer is visible. */
  open?: boolean;
  title?: ReactNode;
  /** Panel width in px (number) or any CSS length. Default 720. */
  width?: number | string;
  /** Called when the backdrop or close button is clicked. */
  onClose?: () => void;
  children?: ReactNode;
  /** Footer node — place buttons here, right-aligned (취소 → 삭제 → 저장). */
  footer?: ReactNode;
  /** Skip rendering children while closed (reset embedded forms). Default true. */
  destroyOnClose?: boolean;
}

/**
 * Right-side drawer for forms with 7+ fields (720px default).
 * Pair with an embedded form (no page-box wrapper, h3 title) inside `children`.
 */
export function Drawer(props: DrawerProps): JSX.Element;
