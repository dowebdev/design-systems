import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const BEFORE = Array.from("09:05 수원");
const AFTER = Array.from("09:20 인천");

/** Same board as SplitFlapDemo: 다음 열차 flips 09:05 수원 to 09:20 인천. */
export function SplitFlapThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-split-flap contents">
        <p className="absolute top-[8px] left-[10px] text-[8px] font-semibold">출발 안내</p>
        <div className="absolute top-[24px] left-[10px] flex gap-[2px] rounded-[6px] bg-slate-950 p-[6px]">
          {AFTER.map((cell, index) => {
            const delay = { animationDelay: `calc(var(--thumb-delay, 0s) + ${index * 60}ms)` };
            return (
              <span
                key={index}
                className="relative h-[22px] w-[15px] overflow-hidden rounded-[3px] bg-slate-800 text-[11px] font-bold text-slate-50"
              >
                <span
                  className="thumb-anim thumb-xsf-old absolute inset-0 grid place-items-center"
                  style={{ ...delay, opacity: 0 }}
                >
                  {BEFORE[index]}
                </span>
                <span
                  className="thumb-anim thumb-xsf-new absolute inset-0 grid place-items-center"
                  style={delay}
                >
                  {cell}
                </span>
                <span className="absolute inset-x-0 top-[10.5px] h-[0.5px] bg-slate-950/70" />
              </span>
            );
          })}
        </div>
        <span className="absolute top-[68px] left-[10px] rounded-[4px] border border-slate-200 px-[7px] py-[3px] text-[7.5px] text-slate-700">
          다음 열차
        </span>
        <ThumbCursor motion="thumb-xsf-cursor" />
      </div>
    </ThumbStage>
  );
}
