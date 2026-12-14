export interface SidebarProps {
  /** Label of the active menu item (matches parents via child membership). */
  activeItem?: string;
}

/** AdminLTE dark sidebar with brand, user panel, search, and nav sections. */
export function Sidebar(props: SidebarProps): JSX.Element;
