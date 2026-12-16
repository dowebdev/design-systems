import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const SEGMENTS = ["10P", "50P", "100P", "다음 기회에", "500P", "1,000P"] as const;
const COLORS = ["#dbeafe", "#fef3c7", "#dcfce7", "#f1f5f9", "#fce7f3", "#ede9fe"];
const GRADIENT = SEGMENTS.map(
  (_, index) => `${COLORS[index]} ${index * 60}deg ${(index + 1) * 60}deg`,
).join(", ");

/** Same wheel as PrizeWheelDemo: 돌리기 spins it, it slows onto 100P, then 100P 당첨!. */
export function PrizeWheelThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-prize-wheel contents">
        <span className="absolute top-[8px] left-[52px] z-10 size-0 border-x-[4px] border-t-[7px] border-x-transparent border-t-slate-900" />
        <span
          style={{ background: `conic-gradient(${GRADIENT})` }}
          className="thumb-anim thumb-wheel-spin absolute top-[12px] left-[16px] size-[80px] rounded-full border-2 border-white shadow ring-1 ring-slate-200"
        >
          {SEGMENTS.map((segment, index) => (
            <span
              key={segment}
              style={{ transform: `rotate(${index * 60 + 30}deg)` }}
              className="absolute inset-0 flex justify-center pt-[6px] text-[5.5px] font-semibold whitespace-nowrap"
            >
              {segment}
            </span>
          ))}
        </span>
        <span className="absolute top-[16px] left-[106px] text-[7.5px] font-semibold">
          오늘의 룰렛
        </span>
        <span className="absolute top-[28px] left-[106px] text-[6.5px] whitespace-nowrap text-slate-600">
          <span className="thumb-anim thumb-wheel-left2">오늘 남은 기회 2번</span>
          <span className="thumb-anim thumb-wheel-left1 absolute top-0 left-0 opacity-0">
            오늘 남은 기회 1번
          </span>
        </span>
        <span className="thumb-anim thumb-wheel-result absolute top-[48px] left-[106px] text-[9px] font-semibold whitespace-nowrap opacity-0">
          100P 당첨!
        </span>
        <span className="absolute top-[76px] left-[106px] grid h-[16px] w-[50px] place-items-center rounded-full bg-slate-900 text-[7px] font-medium text-white">
          돌리기
        </span>
        <ThumbCursor motion="thumb-wheel-cursor" />
      </div>
    </ThumbStage>
  );
}
