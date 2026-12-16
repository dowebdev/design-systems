import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"] as const;

/** Same keypad as PinPadDemo: six taps fill the six dots, then 확인됐어요. */
export function PinPadThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-pin-pad contents">
        <span className="absolute top-[5px] left-0 w-full text-center text-[6.5px] font-medium">
          간편 비밀번호 6자리를 눌러 주세요
        </span>
        <span className="absolute top-[17px] left-[61px] flex gap-[5px]">
          {Array.from({ length: 6 }, (_, index) => (
            <span key={index} className="relative size-[6px] rounded-full bg-slate-200">
              <span
                className={`thumb-anim thumb-pinpad-dot${index} absolute inset-0 rounded-full bg-slate-900 opacity-0`}
              />
            </span>
          ))}
        </span>
        <span className="absolute top-[28px] left-[50px] grid w-[76px] grid-cols-3 gap-[2px]">
          {KEYS.map((key, index) => (
            <span key={index} className="grid h-[15px] place-items-center text-[8px] font-medium">
              {key}
            </span>
          ))}
        </span>
        <span className="thumb-anim thumb-pinpad-done absolute top-[98px] left-0 w-full text-center text-[7px] font-medium text-emerald-700 opacity-0">
          확인됐어요
        </span>
        <ThumbCursor motion="thumb-pinpad-cursor" />
      </div>
    </ThumbStage>
  );
}
