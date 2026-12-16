import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same field as ClearableFieldDemo: the X empties it and focus stays. */
export function ClearableFieldThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-clear-button contents">
        <div className="absolute top-[24px] left-[10px] h-[62px] w-[156px] rounded-[8px] border border-slate-200">
          <p className="absolute top-[10px] left-[10px] text-[8.5px] font-medium">상품 이름</p>
          <span className="absolute top-[28px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-slate-300" />
          <span className="thumb-anim thumb-ycl-empty absolute top-[28px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-blue-600 opacity-0 ring-2 ring-blue-600/20" />
          <span className="thumb-anim thumb-ycl-empty absolute top-[28px] left-[16px] text-[8.5px] leading-[20px] text-slate-500 opacity-0">
            예: 머그컵
          </span>
          <span className="thumb-anim thumb-ycl-filled absolute top-[28px] left-[16px] text-[8.5px] leading-[20px]">
            린넨 셔츠
          </span>
          <svg
            viewBox="0 0 16 16"
            className="thumb-anim thumb-ycl-filled absolute top-[33px] left-[129px] size-[10px] text-slate-600"
          >
            <path
              d="m4 4 8 8m0-8-8 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <ThumbCursor motion="thumb-ycl-cursor" />
      </div>
    </ThumbStage>
  );
}
