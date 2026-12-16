import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

// shuffleKeys(1) and shuffleKeys(2), the demo's first two layouts.
const FIRST = ["", "7", "2", "4", "9", "1", "8", "6", "5", "0", "", "3"] as const;
const SECOND = ["7", "3", "2", "", "9", "1", "5", "8", "", "6", "4", "0"] as const;

function Keys({ keys, motion }: { readonly keys: readonly string[]; readonly motion: string }) {
  return (
    <span
      className={`thumb-anim ${motion} absolute top-[25px] left-[43px] grid w-[88px] grid-cols-3 gap-[2px]`}
    >
      {keys.map((key, index) => (
        <span
          key={index}
          className="grid h-[12px] place-items-center rounded-[2px] bg-slate-100 text-[7.5px] font-medium"
        >
          {key}
        </span>
      ))}
    </span>
  );
}

/** Same keypad as SecureKeypadDemo: 재배열 lays the digits out again, then four taps fill the dots. */
export function SecureKeypadThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-secure-keypad contents">
        <span className="absolute top-[4px] left-0 w-full text-center text-[7px] font-medium">
          계좌 비밀번호 4자리
        </span>
        <span className="absolute top-[15px] left-[70px] flex gap-[5px]">
          {Array.from({ length: 4 }, (_, index) => (
            <span key={index} className="relative size-[6px] rounded-full bg-slate-200">
              <span
                className={`thumb-anim thumb-seckey-dot${index} absolute inset-0 rounded-full bg-slate-900 opacity-0`}
              />
            </span>
          ))}
        </span>
        <Keys keys={FIRST} motion="thumb-seckey-first" />
        <Keys keys={SECOND} motion="thumb-seckey-second opacity-0" />
        <span className="absolute top-[81px] left-[43px] grid h-[12px] w-[43px] place-items-center rounded-[2px] border border-slate-300 text-[6.5px]">
          재배열
        </span>
        <span className="absolute top-[81px] left-[88px] grid h-[12px] w-[43px] place-items-center rounded-[2px] border border-slate-300 text-[7px]">
          ⌫
        </span>
        <span className="thumb-anim thumb-seckey-done absolute top-[98px] left-0 w-full text-center text-[7px] font-medium text-emerald-700 opacity-0">
          입력됐어요
        </span>
        <ThumbCursor motion="thumb-seckey-cursor" />
      </div>
    </ThumbStage>
  );
}
