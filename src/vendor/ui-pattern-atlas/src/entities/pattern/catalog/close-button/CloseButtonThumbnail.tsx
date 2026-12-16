import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same notice as CloseButtonDemo: the X puts it away, 안내 다시 보기 brings it back. */
export function CloseButtonThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-close-button contents">
        <span className="thumb-anim thumb-ycb-closed absolute top-[45px] left-[53px] w-[70px] rounded-[5px] border border-slate-300 text-center text-[8px] leading-[20px] font-semibold opacity-0">
          안내 다시 보기
        </span>
        <div className="thumb-anim thumb-ycb-open absolute top-[31px] left-[18px] h-[50px] w-[140px] rounded-[8px] border border-slate-200 bg-white shadow-md">
          <p className="absolute top-[11px] left-[11px] text-[9px] font-semibold">
            쿠폰을 받았어요
          </p>
          <p className="absolute top-[27px] left-[11px] text-[7.5px] text-slate-600">
            일요일까지 쓸 수 있어요
          </p>
          <svg
            viewBox="0 0 16 16"
            className="absolute top-[10px] left-[119px] size-[11px] text-slate-600"
          >
            <path
              d="m3 3 10 10m0-10L3 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <ThumbCursor motion="thumb-ycb-cursor" />
      </div>
    </ThumbStage>
  );
}
