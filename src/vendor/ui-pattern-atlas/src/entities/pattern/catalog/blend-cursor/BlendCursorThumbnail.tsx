import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same poster as BlendCursorDemo: the circle crosses the words and inverts them. */
export function BlendCursorThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-blend-cursor contents">
        <div className="absolute inset-0 isolate bg-white text-center">
          <p className="mt-[30px] text-[28px] leading-[34px] font-black text-slate-950">
            전시 시작
          </p>
          <p className="mt-[2px] text-[8px] text-slate-600">포인터를 글자 위로 옮겨 보세요</p>
          <span
            className="thumb-anim thumb-xbc-circle absolute top-0 left-0 -m-[19px] size-[38px] rounded-full bg-white mix-blend-difference"
            style={{ transform: "translate(64px, 48px)" }}
          />
        </div>
        <ThumbCursor motion="thumb-xbc-cursor" />
      </div>
    </ThumbStage>
  );
}
