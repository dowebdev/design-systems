import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 맥도날드 example in BundlePricingDemo: 단품만 → 세트 묶음, then its key action. */
export function BundlePricingThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-bun contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">맥도날드</span>
          <span>세트 묶음</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-bun-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">단품만</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-bun-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">세트 묶음</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-bun-off col-start-1 row-start-1">
                <div className="space-y-1">
                  <p className="flex justify-between">
                    <span>버거</span>
                    <span>5,500원</span>
                  </p>
                  <p className="flex justify-between">
                    <span>감자튀김</span>
                    <span>2,500원</span>
                  </p>
                  <p className="flex justify-between">
                    <span>콜라</span>
                    <span>2,000원</span>
                  </p>
                  <p className="flex justify-between border-t border-slate-200 pt-1 font-semibold">
                    <span>합계</span>
                    <span>10,000원</span>
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-bun-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">버거 세트</p>
                  <p className="text-[11px] text-slate-500">버거 + 감자튀김 + 콜라</p>
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-base font-bold text-slate-900">7,900원</span>
                    <span className="text-[11px] text-slate-400 line-through">10,000원</span>
                  </p>
                  <p className="w-full rounded-md bg-amber-400 py-1.5 text-center font-semibold text-slate-900">
                    세트로 담기
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-bun-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">버거 세트</p>
                  <p className="text-[11px] text-slate-500">버거 + 감자튀김 + 콜라</p>
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-base font-bold text-slate-900">7,900원</span>
                    <span className="text-[11px] text-slate-400 line-through">10,000원</span>
                  </p>
                  <p className="rounded-md bg-emerald-50 px-2 py-1.5 text-emerald-800">
                    단품보다 2,100원 아꼈어요
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-bun-cursor" />
      </div>
    </ThumbStage>
  );
}
