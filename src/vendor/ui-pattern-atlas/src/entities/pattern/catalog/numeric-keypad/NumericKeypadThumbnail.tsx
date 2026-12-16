import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "←"];
const AMOUNTS = [
  ["thumb-ynk-a", "0원"],
  ["thumb-ynk-b", "3원"],
  ["thumb-ynk-c", "30원"],
  ["thumb-ynk-d", "300원"],
  ["thumb-ynk-e", "3,000원"],
] as const;

/** Same pad as NumericKeypadDemo: 3, then 0 three times. */
export function NumericKeypadThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-numeric-keypad contents">
        <p className="absolute top-[6px] left-[30px] text-[8px] text-slate-600">보낼 금액</p>
        {AMOUNTS.map(([motion, amount]) => (
          <p
            key={motion}
            className={`thumb-anim ${motion} absolute top-[4px] right-[30px] text-[10px] font-semibold tabular-nums ${motion === "thumb-ynk-e" ? "" : "opacity-0"}`}
          >
            {amount}
          </p>
        ))}
        <div className="absolute top-[23px] left-[30px] grid w-[116px] grid-cols-3 gap-[3px]">
          {KEYS.map((key, index) => (
            <span
              key={index}
              className={`h-[18px] rounded-[4px] text-center text-[8.5px] leading-[18px] font-semibold ${key ? "bg-slate-100" : ""}`}
            >
              {key}
            </span>
          ))}
        </div>
        <ThumbCursor motion="thumb-ynk-cursor" />
      </div>
    </ThumbStage>
  );
}
