import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as BaitAndSwitchDemo: the action on the dark pattern side, then on the fair side. */
export function BaitAndSwitchThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-bait-and-switch contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-bas-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-bas-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-bas-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">
                무선 이어폰 <span className="text-rose-700">9,900원</span>
              </p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  광고한 상품 대신 비싼 상품
                </span>
                <span className="inline-block text-center w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                  9,900원에 담기
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-bas-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">
                무선 이어폰 <span className="text-rose-700">9,900원</span>
              </p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  광고한 상품 대신 비싼 상품
                </span>
                <p className="text-xs text-slate-600">이 상품은 품절이라 비슷한 상품을 담았어요</p>
                <p className="mt-1 text-sm font-bold">장바구니: 무선 이어폰 프로 39,000원</p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-bas-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">무선 이어폰 9,900원</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  품절을 알리고 고르게 함
                </span>
                <p className="text-xs font-medium text-slate-700">지금은 품절이에요</p>
                <div className="mt-2 flex gap-1.5">
                  <span className="inline-block flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                    입고 알림 받기
                  </span>
                  <span className="inline-block flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                    비슷한 상품 보기
                  </span>
                </div>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-bas-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">무선 이어폰 9,900원</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  품절을 알리고 고르게 함
                </span>
                <p className="text-xs font-medium text-slate-700">지금은 품절이에요</p>
                <p className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                  입고되면 알려 드릴게요
                </p>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-bas-cursor" />
      </div>
    </ThumbStage>
  );
}
