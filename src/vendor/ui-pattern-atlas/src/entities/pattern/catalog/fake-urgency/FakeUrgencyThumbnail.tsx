import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as FakeUrgencyDemo: the action on the dark pattern side, then on the fair side. */
export function FakeUrgencyThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-fake-urgency contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-fur-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-fur-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-fur-d0 col-start-1 row-start-1">
              <div className="-mx-1.5 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  반복 초기화되는 카운트다운
                </span>
                <p className="text-sm font-bold text-rose-700 tabular-nums">특가 종료까지 01:42</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                새로고침
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fur-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  반복 초기화되는 카운트다운
                </span>
                <p className="text-sm font-bold text-rose-700 tabular-nums">특가 종료까지 10:00</p>
                <p className="text-xs text-slate-600 tabular-nums">새로고침하면 다시 10:00부터</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                새로고침
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fur-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  고정된 실제 마감 일시
                </span>
                <p className="text-sm font-semibold tabular-nums">
                  특가는 11월 30일 23:59에 끝나요
                </p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                새로고침
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fur-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  고정된 실제 마감 일시
                </span>
                <p className="text-sm font-semibold tabular-nums">
                  특가는 11월 30일 23:59에 끝나요
                </p>
                <p className="text-xs text-slate-600">새로고침해도 마감은 그대로예요</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                새로고침
              </span>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-fur-cursor" />
      </div>
    </ThumbStage>
  );
}
