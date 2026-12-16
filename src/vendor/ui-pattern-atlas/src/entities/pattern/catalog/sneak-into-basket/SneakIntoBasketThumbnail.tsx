import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as SneakIntoBasketDemo: the action on the dark pattern side, then on the fair side. */
export function SneakIntoBasketThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-sneak-into-basket contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-snb-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-snb-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-snb-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  동의 없이 자동 포함
                </span>
                <div className="flex items-center justify-between gap-2 text-sm tabular-nums">
                  <span>
                    배송 보험 3,000원 <span className="text-xs text-slate-500">(자동 추가)</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-400 underline">빼기</span>
                </div>
                <p className="mt-1 text-sm font-bold tabular-nums">합계 42,000원</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                결제하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-snb-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  동의 없이 자동 포함
                </span>
                <p className="text-sm tabular-nums">
                  배송 보험 3,000원 <span className="text-xs text-slate-500">(자동 추가)</span>
                </p>
                <p className="mt-1 text-sm font-bold tabular-nums">합계 42,000원</p>
              </div>
              <p className="mt-2.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 tabular-nums">
                고르지 않은 보험까지 42,000원을 결제했어요
              </p>
            </div>
            <div
              className="thumb-anim thumb-dp-snb-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  체크할 때만 합계 반영
                </span>
                <div className="flex items-center gap-2 text-sm tabular-nums">
                  <span className="size-3.5 shrink-0 rounded-[3px] border border-slate-400 bg-white" />{" "}
                  배송 보험 3,000원 추가
                </div>
                <p className="mt-1 text-sm font-bold tabular-nums">합계 39,000원</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                결제하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-snb-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  체크할 때만 합계 반영
                </span>
                <div className="flex items-center gap-2 text-sm tabular-nums">
                  <span className="grid size-3.5 shrink-0 place-items-center rounded-[3px] bg-blue-600 text-[9px] text-white">
                    ✓
                  </span>{" "}
                  배송 보험 3,000원 추가
                </div>
                <p className="mt-1 text-sm font-bold tabular-nums">합계 42,000원</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                결제하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-snb-g2 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold tabular-nums">린넨 셔츠 39,000원</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  체크할 때만 합계 반영
                </span>
                <p className="text-sm font-bold tabular-nums">합계 42,000원</p>
              </div>
              <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 tabular-nums">
                42,000원을 결제했어요
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-snb-cursor" />
      </div>
    </ThumbStage>
  );
}
