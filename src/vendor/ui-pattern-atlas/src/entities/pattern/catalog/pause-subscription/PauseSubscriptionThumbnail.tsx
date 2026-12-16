import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const OPTIONS = [
  { id: "1", label: "1개월", resume: "1월 10일에 다시 시작" },
  { id: "2", label: "2개월", resume: "2월 10일에 다시 시작" },
  { id: "3", label: "3개월", resume: "3월 10일에 다시 시작" },
] as const;

/** Same flow as PauseSubscriptionDemo: pick 2개월, confirm, and see the date billing returns. */
export function PauseSubscriptionThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-pause-subscription contents">
        <span className="thumb-anim thumb-pause-pick absolute inset-0">
          <span className="absolute top-[7px] left-[20px] text-[7.5px] font-semibold">
            얼마 동안 멈출까요?
          </span>
          {OPTIONS.map((option, index) => (
            <span
              key={option.id}
              className="absolute left-[20px] flex h-[17px] w-[136px] items-center gap-[5px] rounded-[4px] border border-slate-200 px-[6px]"
              style={{ top: 21 + index * 20 }}
            >
              <span className="relative size-[7px] rounded-full border border-slate-400">
                {index < 2 ? (
                  <span
                    className={`thumb-anim ${index === 0 ? "thumb-pause-dot1" : "thumb-pause-dot2 opacity-0"} absolute inset-[1.5px] rounded-full bg-slate-900`}
                  />
                ) : null}
              </span>
              <span className="flex-1 text-[6.5px] font-medium">{option.label}</span>
              <span className="text-[5.5px] whitespace-nowrap text-slate-500">{option.resume}</span>
            </span>
          ))}
          <span className="absolute top-[84px] left-[20px] grid h-[17px] w-[136px] place-items-center rounded-[4px] bg-slate-900 text-[7px] font-medium text-white">
            <span className="thumb-anim thumb-pause-one">1개월 멈추기</span>
            <span className="thumb-anim thumb-pause-two absolute inset-0 grid place-items-center opacity-0">
              2개월 멈추기
            </span>
          </span>
        </span>
        <span className="thumb-anim thumb-pause-done absolute top-[26px] left-[20px] h-[60px] w-[136px] rounded-[4px] border border-slate-200 p-[8px] opacity-0">
          <span className="block text-[7.5px] font-semibold">구독을 멈췄어요</span>
          <span className="mt-[3px] block text-[6.5px] text-slate-600">2월 10일에 다시 시작</span>
          <span className="mt-[8px] grid h-[15px] place-items-center rounded-[4px] border border-slate-300 text-[6.5px] font-medium">
            지금 다시 시작
          </span>
        </span>
        <ThumbCursor motion="thumb-pause-cursor" />
      </div>
    </ThumbStage>
  );
}
