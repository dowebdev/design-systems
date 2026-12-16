import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same videos as CursorLabelDemo: 재생 follows the pointer over 커피 내리기, then a click plays it. */
export function CursorLabelThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-cursor-label contents">
        <div className="absolute top-[8px] left-[12px] flex gap-[8px]">
          {[
            ["식빵 굽기", "from-amber-200 to-orange-500"],
            ["커피 내리기", "from-sky-300 to-indigo-600"],
          ].map(([title, tone]) => (
            <div key={title} className="w-[72px]">
              <span className={`block h-[58px] rounded-[7px] bg-linear-to-br ${tone}`} />
              <p className="mt-[3px] text-[8px] font-semibold">{title}</p>
            </div>
          ))}
        </div>
        <p className="thumb-anim thumb-xcl-status absolute top-[90px] left-[12px] text-[8px] text-slate-600">
          커피 내리기 영상을 재생해요.
        </p>
        <span
          className="thumb-anim thumb-xcl-label absolute top-0 left-0 rounded-full bg-slate-900 px-[6px] py-[2px] text-[8px] font-semibold text-white"
          style={{ transform: "translate(136px, 48px)" }}
        >
          재생
        </span>
        <ThumbCursor motion="thumb-xcl-cursor" />
      </div>
    </ThumbStage>
  );
}
