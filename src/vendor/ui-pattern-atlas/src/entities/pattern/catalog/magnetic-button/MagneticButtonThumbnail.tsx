import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same button as MagneticButtonDemo: it leans toward the pointer, then 문의하기 is pressed. */
export function MagneticButtonThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-magnetic-button contents">
        <span className="absolute top-[12px] left-[43px] size-[90px] rounded-full border border-dashed border-slate-300" />
        <div className="absolute inset-x-0 top-[44px] grid place-items-center">
          <span className="thumb-anim thumb-xmg-button rounded-full bg-indigo-600 px-[14px] py-[6px] text-[10px] font-semibold text-white">
            문의하기
          </span>
        </div>
        <p className="thumb-anim thumb-xmg-status absolute inset-x-0 top-[92px] text-center text-[8px] text-slate-600">
          문의 창을 열었어요.
        </p>
        <ThumbCursor motion="thumb-xmg-cursor" />
      </div>
    </ThumbStage>
  );
}
