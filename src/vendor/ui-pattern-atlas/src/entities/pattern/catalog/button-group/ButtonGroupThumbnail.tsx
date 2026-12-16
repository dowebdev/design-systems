import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same calendar header as ButtonGroupDemo: › moves to 2027년 1월, 오늘 brings back 2026년 12월. */
export function ButtonGroupThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-button-group contents">
        <span className="thumb-anim thumb-buttongroup-today absolute top-[46px] left-[12px] text-[9px] font-semibold whitespace-nowrap">
          2026년 12월
        </span>
        <span className="thumb-anim thumb-buttongroup-next absolute top-[46px] left-[12px] text-[9px] font-semibold whitespace-nowrap opacity-0">
          2027년 1월
        </span>
        <span className="absolute top-[42px] left-[90px] flex h-[20px] overflow-hidden rounded-[5px] border border-slate-300 text-[7.5px]">
          <span className="grid w-[18px] place-items-center">‹</span>
          <span className="grid w-[32px] place-items-center border-x border-slate-300">오늘</span>
          <span className="grid w-[18px] place-items-center">›</span>
        </span>
        <ThumbCursor motion="thumb-buttongroup-cursor" />
      </div>
    </ThumbStage>
  );
}
