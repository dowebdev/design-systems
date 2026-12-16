import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same product as RippleDemo: 담기 is pressed on its right side and the wave starts there. */
export function RippleThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-ripple contents">
        <div className="absolute top-[12px] left-[18px] h-[86px] w-[140px] rounded-[10px] border border-slate-200 p-[11px]">
          <div className="flex items-baseline justify-between">
            <p className="text-[10px] font-semibold">머그컵</p>
            <p className="text-[8px] text-slate-600">12,000원</p>
          </div>
          <div className="relative mt-[6px] grid h-[24px] place-items-center overflow-hidden rounded-[6px] bg-indigo-600 text-[10px] font-semibold text-white">
            <span className="thumb-anim thumb-xrp-wave absolute -top-[88px] -left-[12px] size-[200px] rounded-full bg-white" />
            <span className="relative">담기</span>
          </div>
          <p className="thumb-anim thumb-xrp-status mt-[6px] text-[8px] text-slate-600">
            장바구니에 1개
          </p>
        </div>
        <ThumbCursor motion="thumb-xrp-cursor" />
      </div>
    </ThumbStage>
  );
}
