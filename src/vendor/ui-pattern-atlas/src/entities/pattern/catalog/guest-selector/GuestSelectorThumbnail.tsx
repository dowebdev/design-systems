import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const TYPES = [
  { label: "성인", hint: "13세 이상", count: "2" },
  { label: "어린이", hint: "2~12세", count: "0" },
  { label: "유아", hint: "2세 미만", count: "0" },
] as const;

/** Same picker as GuestSelectorDemo: open 인원, add a child, and the summary follows. */
export function GuestSelectorThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-guest-selector contents">
        <span className="absolute top-[6px] left-[24px] h-[24px] w-[128px] rounded-[4px] border border-slate-300 px-[6px] py-[3px]">
          <span className="block text-[5.5px] text-slate-500">인원</span>
          <span className="relative block text-[7px] font-medium">
            <span className="thumb-anim thumb-guest-sum1">성인 2</span>
            <span className="thumb-anim thumb-guest-sum2 absolute top-0 left-0 whitespace-nowrap opacity-0">
              성인 2, 어린이 1
            </span>
          </span>
        </span>
        <span className="thumb-anim thumb-guest-panel absolute top-[34px] left-[24px] w-[128px] rounded-[4px] border border-slate-200 bg-white px-[6px] opacity-0 shadow-sm">
          {TYPES.map((type, index) => (
            <span
              key={type.label}
              className={`flex h-[22px] items-center justify-between ${index > 0 ? "border-t border-slate-100" : ""}`}
            >
              <span className="leading-[7px]">
                <span className="block text-[6.5px] font-medium">{type.label}</span>
                <span className="block text-[5px] text-slate-500">{type.hint}</span>
              </span>
              <span className="flex items-center gap-[5px] text-[7px]">
                <span className="grid size-[11px] place-items-center rounded-full border border-slate-300">
                  −
                </span>
                <span className="relative w-[5px] text-center">
                  {index === 1 ? (
                    <>
                      <span className="thumb-anim thumb-guest-c0">0</span>
                      <span className="thumb-anim thumb-guest-c1 absolute top-0 left-0 opacity-0">
                        1
                      </span>
                    </>
                  ) : (
                    type.count
                  )}
                </span>
                <span className="grid size-[11px] place-items-center rounded-full border border-slate-300">
                  +
                </span>
              </span>
            </span>
          ))}
        </span>
        <ThumbCursor motion="thumb-guest-cursor" />
      </div>
    </ThumbStage>
  );
}
