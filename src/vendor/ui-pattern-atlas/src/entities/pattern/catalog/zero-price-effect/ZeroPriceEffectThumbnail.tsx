import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 아마존 example in ZeroPriceEffectDemo: 배송비 표시 → 무료까지 안내, then its key action. */
export function ZeroPriceEffectThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-zer contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">아마존</span>
          <span>무료까지 안내</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-zer-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">배송비 표시</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-zer-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">무료까지 안내</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-zer-off col-start-1 row-start-1">
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">장바구니</p>
                  <p className="flex justify-between">
                    <span>주문 합계</span>
                    <span>$29.00</span>
                  </p>
                  <p className="flex justify-between text-slate-600">
                    <span>배송비</span>
                    <span>$5.99</span>
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-zer-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">장바구니</p>
                  <p className="flex justify-between">
                    <span>주문 합계</span>
                    <span>$29.00</span>
                  </p>
                  <p className="rounded-md bg-emerald-50 px-2 py-1.5 text-emerald-800">
                    $6.00 더 담으면 배송비 무료
                  </p>
                  <p className="w-full rounded-md bg-amber-400 py-1.5 text-center font-semibold text-slate-900">
                    양말 $7.00 담기
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-zer-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">장바구니</p>
                  <p className="flex justify-between">
                    <span>주문 합계</span>
                    <span>$36.00</span>
                  </p>
                  <p className="rounded-md bg-emerald-50 px-2 py-1.5 text-emerald-800">
                    무료 배송이 적용됐어요
                  </p>
                  <p className="w-full rounded-md bg-amber-400 py-1.5 text-center font-semibold text-slate-900 opacity-50">
                    양말 $7.00 담기
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-zer-cursor" />
      </div>
    </ThumbStage>
  );
}
