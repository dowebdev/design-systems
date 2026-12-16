import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the LinkedIn interrupted profile step in ZeigarnikDemo: 2/5 → 이어 쓰기 → 3/5. */
export function ZeigarnikThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-zeigarnik-effect contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">링크드인</span>
          <span className="relative h-[8px] w-[24px] text-right font-semibold tabular-nums">
            <span className="thumb-anim thumb-dk-zeigarnik-c4 absolute inset-0 text-blue-700">
              2 / 5
            </span>
            <span
              className="thumb-anim thumb-dk-zeigarnik-c5 absolute inset-0 text-emerald-600"
              style={{ opacity: 0 }}
            >
              3 / 5
            </span>
          </span>
        </div>
        <div className="absolute top-[20px] left-[12px] flex h-[86px] w-[152px] flex-col justify-between rounded-[10px] border border-slate-200 bg-slate-50 p-[8px]">
          <div>
            <b className="block text-[6.5px] text-slate-800">프로필 작성 중</b>
            <div className="mt-[5px] grid grid-cols-5 gap-[3px]">
              <span className="h-[5px] rounded-full bg-blue-600" />
              <span className="h-[5px] rounded-full bg-blue-600" />
              <span className="relative h-[5px] overflow-hidden rounded-full bg-slate-200">
                <span
                  className="thumb-anim thumb-dk-zeigarnik-bar5 absolute inset-0 rounded-full bg-emerald-500"
                  style={{ opacity: 0 }}
                />
              </span>
              <span className="h-[5px] rounded-full bg-slate-200" />
              <span className="h-[5px] rounded-full bg-slate-200" />
            </div>
          </div>
          <div className="relative h-[26px]">
            <div className="thumb-anim thumb-dk-zeigarnik-todo absolute inset-0 flex items-center justify-between rounded-[7px] border border-slate-200 bg-white px-[6px]">
              <span className="text-[5.5px] font-semibold text-slate-800">경력 소개 미완료</span>
              <span className="grid h-[16px] w-[42px] place-items-center rounded-[5px] bg-blue-600 text-[5px] font-semibold text-white">
                이어 쓰기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dk-zeigarnik-done absolute inset-0 flex items-center justify-center rounded-[7px] border border-emerald-200 bg-emerald-50 text-[6px] font-bold text-emerald-700"
              style={{ opacity: 0 }}
            >
              경력 저장 완료
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-zeigarnik-effect-cursor" />
      </div>
    </ThumbStage>
  );
}
