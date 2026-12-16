import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as NaggingDemo: the action on the dark pattern side, then on the fair side. */
export function NaggingThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-nagging contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-nag-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-nag-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-nag-d0 col-start-1 row-start-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold">알림을 켜 주세요</p>
                <span className="shrink-0 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
                  알림 켜기
                </span>
              </div>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  반복 요청·거절 선택지 없음
                </span>
                <p className="text-xs text-slate-600">오늘 3번째 요청</p>
                <span className="mt-2 inline-block w-full rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  나중에
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-nag-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold">알림을 켜 주세요</p>
                <span className="shrink-0 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
                  알림 켜기
                </span>
              </div>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  반복 요청·거절 선택지 없음
                </span>
                <p className="text-xs text-slate-600">닫자마자 또 떴어요 · 오늘 4번째 요청</p>
                <span className="mt-2 inline-block w-full rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  나중에
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-nag-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold">알림을 켜 주세요</p>
                <span className="shrink-0 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
                  알림 켜기
                </span>
              </div>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  영구 거절 선택지 제공
                </span>
                <p className="text-xs text-slate-600">한 번만 물어요</p>
                <div className="mt-2 flex gap-1.5">
                  <span className="inline-block flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                    나중에
                  </span>
                  <span className="inline-block flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                    다시 묻지 않기
                  </span>
                </div>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-nag-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  영구 거절 선택지 제공
                </span>
                <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                  다시 묻지 않을게요
                </p>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-nag-cursor" />
      </div>
    </ThumbStage>
  );
}
