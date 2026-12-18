// 생성됨 - 원본은 company-ui.d.ts (node tools/build-meta.mjs)
// 관리자 디자인(Company) — company-ui.mjs 의 타입. 쓰는 법은 같은 폴더 README.md
import type { ReactNode, ReactElement, ChangeEventHandler, KeyboardEventHandler, MouseEventHandler } from "react";

export type Tone = "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "light" | "dark" | "purple" | "default";
/** 간격 단계 - Bootstrap 4 spacer (1 = 4px · 2 = 8px · 3 = 16px · 4 = 24px · 5 = 48px) */
export type Gap = 1 | 2 | 3 | 4 | 5;
type El = ReactElement | null;

// ─── 배치·글자 ───
export interface FlowProps {
  as?: string; gap?: Gap; align?: "start" | "center" | "end" | "baseline" | "stretch"; justify?: "start" | "center" | "end" | "between";
  wrap?: boolean; grow?: boolean; pad?: Gap; mt?: 1 | 2 | 3 | 4; span?: "all"; children?: ReactNode;
}
export function Row(p: FlowProps): El;
export function Stack(p: FlowProps): El;
export function Grid(p: Omit<FlowProps, "justify" | "wrap" | "grow" | "span"> & { cols?: 1 | 2 | 3 | 4 | 6 | 12 }): El;
export function Col(p: { span?: 3 | 4 | 6 | 8 | 12; mt?: 1 | 2 | 3 | 4; children?: ReactNode }): El;
export function Text(p: {
  as?: string; size?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "base" | "ui" | "sm" | "xs";
  tone?: "muted" | "heading" | "body" | "danger" | "success" | "primary"; weight?: "light" | "regular" | "semibold" | "bold";
  mono?: boolean; caps?: boolean; strike?: boolean; children?: ReactNode;
}): El;
/** Font Awesome - name 은 "fas fa-plus" 처럼 클래스 전체 */
export function Icon(p: { name?: string; gap?: boolean }): El;

// ─── 버튼 ───
export function Button(p: {
  variant?: Exclude<Tone, "purple" | "default"> | "default" | "link"; outline?: boolean; size?: "lg" | "sm" | "xs"; block?: boolean;
  icon?: string; disabled?: boolean; type?: "button" | "submit" | "reset"; title?: string; ariaLabel?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>; children?: ReactNode;
}): El;
export function InspectionButton(p: { status?: "pass" | "fail" | "pending"; selected?: boolean; size?: "sm" | "xs"; disabled?: boolean; onClick?: MouseEventHandler<HTMLButtonElement>; children?: ReactNode }): El;

// ─── 표시 ───
export function Badge(p: { tone?: Tone; pill?: boolean; soft?: boolean; children?: ReactNode }): El;
export function Tag(p: { tone?: Tone; soft?: boolean; icon?: string; children?: ReactNode }): El;
export function Alert(p: { tone?: "success" | "info" | "warning" | "danger"; title?: ReactNode; children?: ReactNode }): El;
export function Card(p: {
  title?: ReactNode; icon?: string; accent?: Tone; tools?: boolean; extra?: ReactNode; onCollapse?: () => void; onClose?: () => void;
  variant?: "section"; flush?: boolean; footer?: ReactNode; children?: ReactNode;
}): El;
export function SmallBox(p: { value: ReactNode; suffix?: ReactNode; label: ReactNode; tone?: Tone; icon?: string; more?: ReactNode; href?: string; onMore?: MouseEventHandler }): El;
export function InfoBox(p: { icon?: string; tone?: Tone; label: ReactNode; value: ReactNode }): El;
export function Progress(p: { value: number; tone?: Tone; size?: "sm"; label?: string }): El;
export function Skeleton(p: { shape?: "line" | "title" | "circle" | "button"; width?: 90 | 75 | 60 | 40 }): El;
export function EmptyState(p: { icon?: string; message?: ReactNode; action?: ReactNode }): El;
export function Tooltip(p: { text: ReactNode; placement?: "top" | "bottom"; open?: boolean; children?: ReactNode }): El;

// ─── 입력 ───
interface FieldBase<T> { id?: string; name?: string; value?: string | number; defaultValue?: string | number; disabled?: boolean; invalid?: boolean; onChange?: ChangeEventHandler<T> }
export function Input(p: FieldBase<HTMLInputElement> & { type?: string; placeholder?: string; readOnly?: boolean; onKeyDown?: KeyboardEventHandler<HTMLInputElement> }): El;
export function Textarea(p: FieldBase<HTMLTextAreaElement> & { rows?: number; placeholder?: string; readOnly?: boolean }): El;
export function Select(p: FieldBase<HTMLSelectElement> & { options: (string | { value: string | number; label: ReactNode })[] }): El;
interface ChoiceProps { name?: string; value?: string; checked?: boolean; defaultChecked?: boolean; disabled?: boolean; onChange?: ChangeEventHandler<HTMLInputElement>; children?: ReactNode }
export function Checkbox(p: ChoiceProps): El;
export function Radio(p: ChoiceProps): El;
export function Toggle(p: { checked?: boolean; disabled?: boolean; onChange?: (next: boolean) => void; label?: ReactNode }): El;
export function SearchInput(p: { value?: string; defaultValue?: string; placeholder?: string; onChange?: ChangeEventHandler<HTMLInputElement>; onKeyDown?: KeyboardEventHandler<HTMLInputElement> }): El;
export function FormField(p: { label: ReactNode; htmlFor?: string; layout?: "stack" | "inline"; labelWidth?: 120 | 96; full?: boolean; required?: boolean; help?: ReactNode; error?: ReactNode; children?: ReactNode }): El;
export function FormGrid(p: { cols?: 1 | 2 | 3; children?: ReactNode }): El;
export function FormActions(p: { mt?: 1 | 2 | 3 | 4; children?: ReactNode }): El;

// ─── 목록 ───
export interface Column<R> { key: string; title: ReactNode; align?: "left" | "center" | "right"; render?: (row: R) => ReactNode }
export function Table<R = Record<string, ReactNode>>(p: { columns: Column<R>[]; rows: R[]; rowKey?: keyof R & string; striped?: boolean; hover?: boolean; onRowClick?: (row: R) => void; empty?: ReactNode }): El;
export function Descriptions(p: { items: { label: string; value: ReactNode; full?: boolean }[]; columns?: 1 | 2 }): El;
/** href(page) 를 주면 칸이 주소로 가는 <a> 가 된다 (못 누르는 칸은 <span aria-disabled>) */
export function Pagination(p: { page: number; totalPages: number; onChange?: (page: number) => void; window?: number; href?: (page: number) => string }): El;
export function PageHeader(p: { title: ReactNode; count?: ReactNode; actions?: ReactNode }): El;
export function Toolbar(p: { search?: Parameters<typeof SearchInput>[0]; children?: ReactNode }): El;
export interface DropdownItem { key?: string; label?: ReactNode; icon?: string; active?: boolean; danger?: boolean; divider?: boolean; onClick?: () => void }
export function Dropdown(p: { label: ReactNode; variant?: Exclude<Tone, "purple" | "default"> | "default"; items: DropdownItem[]; open?: boolean; inline?: boolean }): El;
export function Breadcrumb(p: { items: { label: ReactNode; href?: string; icon?: string; onClick?: MouseEventHandler }[] }): El;

// ─── 겹침 ───
export function Modal(p: { open: boolean; title?: ReactNode; onClose?: () => void; footer?: ReactNode; inline?: boolean; children?: ReactNode }): El;
export function Drawer(p: { open: boolean; title?: ReactNode; onClose?: () => void; footer?: ReactNode; destroyOnClose?: boolean; inline?: boolean; children?: ReactNode }): El;

// ─── 관리자 틀 ───
/** href 가 있으면 주소로 가는 <a class="c-nav-item"> (모양은 버튼과 같다) */
export interface NavItem { key: string; label: ReactNode; icon?: string; href?: string; badge?: { text: ReactNode; tone?: Tone }; children?: NavItem[] }
export function Sidebar(p: {
  brand?: { name: ReactNode; logo?: string }; user?: { name: ReactNode; avatar?: string }; search?: boolean | string;
  sections: { title?: ReactNode; items: NavItem[] }[]; activeKey?: string; onSelect?: (key: string) => void; static?: boolean;
}): El;
export interface NavbarItem { key?: string; label?: ReactNode; icon?: string; ariaLabel?: string; badge?: { text: ReactNode; tone?: Tone }; onClick?: MouseEventHandler }
export function Navbar(p: { left?: NavbarItem[]; right?: NavbarItem[] }): El;
export function Footer(p: { left?: ReactNode; right?: ReactNode }): El;
export function ContentHeader(p: { title: ReactNode; breadcrumb?: Parameters<typeof Breadcrumb>[0]["items"] }): El;
export function PageBox(p: { children?: ReactNode }): El;
export function AdminLayout(p: { sidebar?: ReactNode; navbar?: ReactNode; header?: ReactNode; footer?: ReactNode; collapsed?: boolean; children?: ReactNode }): El;
export function Avatar(p: { src: string; alt?: string; size?: "sm" | "md" }): El;

/** 요소별 속성 목록 (lint 규칙 생성용) */
export const __props: Record<string, Record<string, readonly (string | number)[] | null>>;
