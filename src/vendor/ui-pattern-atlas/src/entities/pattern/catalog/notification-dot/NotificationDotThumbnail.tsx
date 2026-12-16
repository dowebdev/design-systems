import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same bell as NotificationDotDemo: opening it clears the dot, 새 알림 오기 brings it back. */
export function NotificationDotThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-notification-dot contents">
        <span className="absolute top-[20px] left-[70px] grid size-[36px] place-items-center rounded-full border border-slate-300">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="size-[18px] text-slate-700"
          >
            <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15Z" strokeLinejoin="round" />
            <path d="M10 20.5a2 2 0 0 0 4 0" strokeLinecap="round" />
          </svg>
          <span className="thumb-anim thumb-xnd-dot absolute top-[6px] right-[7px] size-[7.5px] rounded-full bg-rose-600 ring-[1.5px] ring-white" />
        </span>
        <span className="absolute top-[70px] left-[61px] grid h-[15px] w-[54px] place-items-center rounded-[4px] border border-slate-300 text-[7px] whitespace-nowrap">
          새 알림 오기
        </span>
        <ThumbCursor motion="thumb-xnd-cursor" />
      </div>
    </ThumbStage>
  );
}
