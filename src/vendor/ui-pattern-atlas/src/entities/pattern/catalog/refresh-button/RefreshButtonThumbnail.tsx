import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const note = "absolute top-[32px] left-[12px] text-[8px] text-slate-600";
const title = "absolute top-[12px] left-[12px] text-[10px] font-semibold";

/** Same orders as RefreshButtonDemo: press, 불러오는 중, then two more orders. */
export function RefreshButtonThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-refresh-button contents">
        <div className="absolute top-[28px] left-[18px] h-[56px] w-[140px] rounded-[8px] border border-slate-200">
          <p className={`thumb-anim thumb-yrf-old ${title} opacity-0`}>새 주문 3건</p>
          <p className={`thumb-anim thumb-yrf-new ${title}`}>새 주문 5건</p>
          <p className={`thumb-anim thumb-yrf-before ${note} opacity-0`}>10분 전 업데이트</p>
          <p className={`thumb-anim thumb-yrf-busy ${note} opacity-0`}>불러오는 중</p>
          <p className={`thumb-anim thumb-yrf-new ${note}`}>방금 업데이트</p>
          <svg
            viewBox="0 0 20 20"
            className="thumb-anim thumb-yrf-spin absolute top-[12px] left-[113px] size-[15px] text-slate-700"
          >
            <path
              d="M16 10a6 6 0 1 1-1.8-4.3M16 3v3.5h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <ThumbCursor motion="thumb-yrf-cursor" />
      </div>
    </ThumbStage>
  );
}
