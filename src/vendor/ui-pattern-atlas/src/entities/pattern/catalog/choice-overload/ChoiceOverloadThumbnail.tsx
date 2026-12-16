import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Netflix Today's Top 10 narrowing scene in ChoiceOverloadDemo. */
export function ChoiceOverloadThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-choice-overload contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">넷플릭스</span>
          <span>오늘의 TOP 10</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] bg-slate-950 p-[6px] text-white">
          <div className="grid h-[13px] grid-cols-2 gap-[4px] rounded bg-white/10 p-[1px] text-[5px] font-semibold">
            <span className="relative grid place-items-center">
              <span
                className="thumb-anim thumb-dk-choice-overload-tab-all absolute inset-0 rounded bg-white"
                style={{ opacity: 0 }}
              />
              <span className="thumb-anim thumb-dk-choice-overload-tab-all-text relative text-slate-300">
                전체 24편
              </span>
            </span>
            <span className="relative grid place-items-center">
              <span className="thumb-anim thumb-dk-choice-overload-tab-top absolute inset-0 rounded bg-red-600" />
              <span className="relative text-white">오늘의 TOP 10</span>
            </span>
          </div>
          <div className="relative mt-[5px] h-[56px]">
            <div
              className="thumb-anim thumb-dk-choice-overload-grid absolute inset-0 grid grid-cols-6 gap-[3px]"
              style={{ opacity: 0 }}
            >
              {Array.from({ length: 18 }, (_, index) => (
                <span key={index} className="rounded-[2px] bg-slate-800" />
              ))}
            </div>
            <div className="thumb-anim thumb-dk-choice-overload-top absolute inset-0 grid grid-cols-3 gap-[4px]">
              <div className="relative flex flex-col justify-between rounded-[6px] border border-red-500 bg-slate-900 p-[4px]">
                <span className="thumb-anim thumb-dk-choice-overload-pick-bg absolute inset-0 rounded-[5px] bg-red-950/60" />
                <b className="relative text-[7px] text-red-500">1</b>
                <div className="relative">
                  <b className="block text-[5px] leading-tight">서울 느와르</b>
                  <span className="thumb-anim thumb-dk-choice-overload-playing block text-[4.5px] text-red-300">
                    재생 중
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-[6px] border border-white/15 bg-slate-900 p-[4px]">
                <b className="text-[7px] text-red-500">2</b>
                <b className="text-[5px] leading-tight">겨울 정원</b>
              </div>
              <div className="flex flex-col justify-between rounded-[6px] border border-white/15 bg-slate-900 p-[4px]">
                <b className="text-[7px] text-red-500">3</b>
                <b className="text-[5px] leading-tight">궤도 여행</b>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-choice-overload-cursor" />
      </div>
    </ThumbStage>
  );
}
