import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same map as ZoomControlsDemo: + twice to 200%, then − twice. */
export function ZoomControlsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-zoom-controls contents">
        <div className="absolute top-[6px] left-[20px] h-[70px] w-[136px] overflow-hidden rounded-[8px] border border-slate-200">
          <div className="thumb-anim thumb-yzm-map absolute inset-0 bg-emerald-100">
            <span className="absolute inset-x-0 top-[64%] h-[22%] bg-sky-300" />
            <span className="absolute inset-y-0 left-[28%] w-[6%] bg-white" />
            <span className="absolute inset-x-0 top-[30%] h-[10%] bg-white" />
            <span className="absolute inset-y-0 left-[70%] w-[4%] bg-white" />
            <span className="absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-900 px-[5px] text-[7px] leading-[11px] whitespace-nowrap text-white">
              시청역
            </span>
          </div>
        </div>
        <div className="absolute top-[83px] left-[52px] h-[22px] w-[72px] rounded-[6px] border border-slate-200">
          <span className="absolute top-0 left-[6px] text-[10px] leading-[20px]">−</span>
          <span className="absolute top-0 right-[6px] text-[10px] leading-[20px]">+</span>
          {(
            [
              ["thumb-yzm-a opacity-0", "100%"],
              ["thumb-yzm-b opacity-0", "150%"],
              ["thumb-yzm-c", "200%"],
            ] as const
          ).map(([motion, scale]) => (
            <span
              key={scale}
              className={`thumb-anim ${motion} absolute inset-x-0 top-0 text-center text-[8px] leading-[20px] tabular-nums`}
            >
              {scale}
            </span>
          ))}
        </div>
        <ThumbCursor motion="thumb-yzm-cursor" />
      </div>
    </ThumbStage>
  );
}
