import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as FakeScarcityDemo: the action on the dark pattern side, then on the fair side. */
export function FakeScarcityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-fake-scarcity contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-fsc-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-fsc-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-fsc-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">가죽 카드지갑</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  허위 품절·경쟁 압박
                </span>
                <p className="text-sm font-bold text-rose-700 tabular-nums">남은 수량 1개!</p>
                <p className="text-xs text-slate-600 tabular-nums">지금 37명이 보고 있어요</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                1개 담기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fsc-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">가죽 카드지갑</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  허위 품절·경쟁 압박
                </span>
                <p className="text-sm font-bold text-rose-700 tabular-nums">남은 수량 1개!</p>
                <p className="text-xs text-slate-600 tabular-nums">
                  담았는데도 여전히 1개 남았대요
                </p>
              </div>
              <p className="mt-2.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                장바구니에 담았어요
              </p>
            </div>
            <div
              className="thumb-anim thumb-dp-fsc-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">가죽 카드지갑</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  실제 수량만 담담히 표기
                </span>
                <p className="text-sm text-slate-700 tabular-nums">재고 12개</p>
                <p className="text-xs text-slate-500 tabular-nums">14:20 기준</p>
              </div>
              <span className="mt-2.5 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                1개 담기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fsc-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">가죽 카드지갑</p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  실제 수량만 담담히 표기
                </span>
                <p className="text-sm text-slate-700 tabular-nums">재고 11개</p>
                <p className="text-xs text-slate-500 tabular-nums">14:20 기준</p>
              </div>
              <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                장바구니에 담았어요
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-fsc-cursor" />
      </div>
    </ThumbStage>
  );
}
