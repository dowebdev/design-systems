"use client";
// 생성됨 - 원본은 사내 관리자 프로젝트의 src/components/admin/ui. 여기를 고치지 말고 원본을 고친 뒤 다시 생성한다

// 관리자 공통 모달·옆 서랍 - 바깥막·ESC·바깥 클릭·머리/본문/발·스크롤 잠금·저장 안 한 변경 확인
import { useCallback, useEffect, useRef, type ReactNode, type Ref } from "react";
import { cx, IconButton } from "./controls";

const UNSAVED = "저장하지 않은 변경사항이 있습니다. 닫으시겠습니까?";

export interface OverlayProps {
  title: ReactNode;
  /** 화면 읽기용 이름. 안 주면 title 이 글자일 때 그대로 */
  label?: string;
  /** 제목 옆 (배지 등) */
  titleExtra?: ReactNode;
  onClose: () => void;
  /** 처리 중이면 ESC·바깥 클릭·X 를 막는다 */
  busy?: boolean;
  /** 저장 안 한 변경이 있으면 ESC·바깥 클릭·X 때 먼저 묻는다. 문구를 주면 그 문구로 */
  unsaved?: boolean | string;
  closeOnEsc?: boolean;
  /** 떠 있는 동안 뒤 화면 스크롤을 막는다 */
  lockScroll?: boolean;
  children: ReactNode;
  ev?: string;
}

/** 닫기 동작 한 벌. 닫기 버튼을 footer 에 둘 때도 같은 확인을 거치려면 이 훅을 쓴다 */
export function useSafeClose(onClose: () => void, unsaved?: boolean | string, busy?: boolean) {
  return useCallback(() => {
    if (busy) return;
    if (unsaved && !window.confirm(typeof unsaved === "string" ? unsaved : UNSAVED)) return;
    onClose();
  }, [onClose, unsaved, busy]);
}

function useOverlay({ onClose, unsaved, busy, closeOnEsc = true, lockScroll }: Pick<OverlayProps, "onClose" | "unsaved" | "busy" | "closeOnEsc" | "lockScroll">) {
  const close = useSafeClose(onClose, unsaved, busy);
  useEffect(() => {
    if (!closeOnEsc) return;
    // 위에 겹친 보기(그림 크게 보기 등)가 먼저 처리했으면(defaultPrevented) 닫지 않는다
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, closeOnEsc]);
  useEffect(() => {
    if (!lockScroll) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lockScroll]);
  return close;
}

export function Modal({ title, label, titleExtra, onClose, busy, unsaved, closeOnEsc, lockScroll, children, ev, width = 560, height = "auto", headSize = "md", padding = "md", split, tabs, footer, bodyRef, plainX, dimWhenBusy, flow, edge }: OverlayProps & {
  /** 좁은 화면에서 좌우를 꽉 채운다 */
  edge?: boolean;
  /** 처리 중이면 본문을 흐리게 */
  dimWhenBusy?: boolean;
  /** 본문 간격을 안쪽에서 정한다 */
  flow?: boolean;
  width?: number;
  /** auto 내용만큼(최대 90vh) · tall 항상 90vh */
  height?: "auto" | "tall";
  /** 제목 크기 - lg 는 사람 이름처럼 크게 */
  headSize?: "md" | "lg";
  padding?: "md" | "sm";
  /** 본문을 통째로 스크롤하지 않는다 - 안쪽 영역이 각자 스크롤 (대조 화면) */
  split?: boolean;
  /** 머리와 본문 사이 탭 */
  tabs?: ReactNode;
  footer?: ReactNode;
  bodyRef?: Ref<HTMLDivElement>;
  /** X 는 확인 없이 닫는다 (unsaved 가 있어도) */
  plainX?: boolean;
}) {
  const close = useOverlay({ onClose, unsaved, busy, closeOnEsc, lockScroll });
  return (
    <div className={cx("s-overlay", edge && "is-edge")} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label ?? (typeof title === "string" ? title : undefined)}
        data-ev={ev}
        className={cx("s-modal", (height === "tall" || split) && "is-tall")}
        style={{ maxWidth: width }}
      >
        <div className={cx("s-modal-head", headSize === "lg" && "is-lg")}>
          <div className="s-modal-title">
            <span>{title}</span>
            {titleExtra}
          </div>
          <IconButton icon="x" iconSize={20} onClick={plainX ? onClose : close} aria-label="닫기" disabled={busy} />
        </div>
        {tabs}
        <div ref={bodyRef} className={cx("s-modal-body", split && "is-split", padding === "sm" && "is-sm", busy && dimWhenBusy && "is-busy", flow && "is-flow")}>{children}</div>
        {footer && <div className="s-modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

/** 오른쪽에서 나오는 서랍 */
export function Drawer({ title, label, titleExtra, onClose, busy, unsaved, closeOnEsc, lockScroll, children, ev, width = 520, top, tabs, footer, padding = "md" }: OverlayProps & {
  width?: number;
  /** 다른 것보다 위에 (상단 알림) */
  top?: boolean;
  tabs?: ReactNode;
  footer?: ReactNode;
  padding?: "md" | "list";
}) {
  const close = useOverlay({ onClose, unsaved, busy, closeOnEsc, lockScroll });
  const ref = useRef<HTMLDivElement>(null);
  // 바깥을 누르면 닫는다 - 서랍 안에서 눌러 밖에서 뗀 경우는 닫지 않게 mousedown 으로
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      // data-keep-overlay 가 붙은 곳(옆에 떠 있는 도움 패널 등)을 눌러도 서랍은 그대로 둔다
      if ((e.target as Element | null)?.closest?.("[data-keep-overlay]")) return;
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [close]);
  return (
    <div className={cx("s-overlay", "is-drawer", top && "is-top")}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={label ?? (typeof title === "string" ? title : undefined)} data-ev={ev} className="s-drawer" style={{ width }}>
        <div className="s-modal-head is-drawer">
          <div className="s-modal-title">
            <span>{title}</span>
            {titleExtra}
          </div>
          <IconButton icon="x" iconSize={20} onClick={close} aria-label="닫기" disabled={busy} />
        </div>
        {tabs}
        <div className={cx("s-drawer-body", padding === "list" && "is-list")}>{children}</div>
        {footer && <div className="s-modal-foot is-drawer">{footer}</div>}
      </div>
    </div>
  );
}
