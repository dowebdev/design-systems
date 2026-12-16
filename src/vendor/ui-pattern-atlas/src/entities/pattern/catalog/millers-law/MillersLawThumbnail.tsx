import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 스트라이프 example in MillersLawDemo: 16자리 붙이기 → 4자리씩 묶기, then its key action. */
export function MillersLawThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-mil contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">스트라이프</span>
          <span>4자리씩 묶기</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-mil-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">16자리 붙이기</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-mil-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">4자리씩 묶기</span>
              </span>
            </div>
            <div className="mt-2">
              <div className="flex items-center justify-between rounded-lg bg-indigo-600 px-2.5 py-2 text-white">
                <div>
                  <p className="text-[9px] font-semibold text-indigo-100">Stripe Checkout</p>
                  <p className="text-xs font-bold">온라인 워크숍</p>
                </div>
                <b className="text-sm">₩24,000</b>
              </div>
            </div>
            <div className="mt-1.5 grid">
              <div className="thumb-anim thumb-sx-mil-off col-start-1 row-start-1">
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-slate-600">카드 번호</p>
                  <p className="block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide tabular-nums text-slate-900">
                    4242424242424242
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-mil-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-slate-600">카드 번호</p>
                  <p className="block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide tabular-nums text-slate-400">
                    1234 1234 1234 1234
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-mil-s1 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-slate-600">카드 번호</p>
                  <p className="block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide tabular-nums text-slate-900">
                    4242
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-mil-s2 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-slate-600">카드 번호</p>
                  <p className="block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide tabular-nums text-slate-900">
                    4242 4242
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-mil-s3 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-slate-600">카드 번호</p>
                  <p className="block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide tabular-nums text-slate-900">
                    4242 4242 4242
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-mil-s4 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1">
                  <p className="text-[11px] font-medium text-slate-600">카드 번호</p>
                  <p className="block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-sm font-semibold tracking-wide tabular-nums text-slate-900">
                    4242 4242 4242 4242
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-mil-cursor" />
      </div>
    </ThumbStage>
  );
}
