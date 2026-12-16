import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as HiddenCostsDemo: the action on the dark pattern side, then on the fair side. */
export function HiddenCostsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-hidden-costs contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-hco-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-hco-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-hco-d0 col-start-1 row-start-1">
              <p className="text-xs text-slate-600">좌석 선택 · 공연 티켓</p>
              <p className="text-lg font-bold tabular-nums">65,000원</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  결제 직전 +6,000원 추가
                </span>
                <span className="inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                  결제하기
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-hco-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-xs text-slate-600">좌석 선택 · 공연 티켓</p>
              <p className="text-lg font-bold tabular-nums">65,000원</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  결제 직전 +6,000원 추가
                </span>
                <p className="text-xs text-slate-600">결제 단계</p>
                <p className="text-lg font-bold text-rose-700 tabular-nums">71,000원</p>
                <p className="text-xs text-slate-600 tabular-nums">예매·발권 수수료 6,000원 추가</p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-hco-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  처음부터 총액 안내
                </span>
                <p className="text-xs text-slate-600">좌석 선택 · 공연 티켓</p>
                <p className="text-lg font-bold tabular-nums">71,000원</p>
                <p className="text-xs text-slate-600">예매·발권 수수료 포함</p>
              </div>
              <span className="mt-2 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                결제하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-hco-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  처음부터 총액 안내
                </span>
                <p className="text-xs text-slate-600">좌석 선택 · 공연 티켓</p>
                <p className="text-lg font-bold tabular-nums">71,000원</p>
                <p className="text-xs text-slate-600">예매·발권 수수료 포함</p>
              </div>
              <p className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 tabular-nums">
                결제 단계 71,000원 · 그대로예요
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-hco-cursor" />
      </div>
    </ThumbStage>
  );
}
