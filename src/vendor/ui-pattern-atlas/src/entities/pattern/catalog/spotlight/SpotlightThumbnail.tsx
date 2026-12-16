import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same panel as SpotlightDemo: the light follows the pointer across the words. */
export function SpotlightThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-spotlight contents">
        <div className="absolute inset-0 overflow-hidden bg-slate-950 text-center text-slate-400">
          <p className="mt-[32px] text-[23px] leading-[28px] font-bold">겨울 컬렉션</p>
          <p className="mt-[3px] text-[9px]">12월 10일 공개</p>
          <span
            className="thumb-anim thumb-xsl-light absolute top-0 left-0 -m-[55px] size-[110px] bg-radial from-slate-400/80 to-transparent to-70% mix-blend-color-dodge"
            style={{ transform: "translate(88px, 52px)" }}
          />
        </div>
        <ThumbCursor motion="thumb-xsl-cursor" />
      </div>
    </ThumbStage>
  );
}
