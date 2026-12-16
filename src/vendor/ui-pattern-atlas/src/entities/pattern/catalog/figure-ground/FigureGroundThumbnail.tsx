import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 애플 iOS example in FigureGroundDemo: 배경 그대로 → 뒤를 어둡게, then its key action. */
export function FigureGroundThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-fig contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 iOS</span>
          <span>뒤를 어둡게</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-fig-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">배경 그대로</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-fig-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">뒤를 어둡게</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-fig-off col-start-1 row-start-1">
                <div className="relative h-32 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
                  <div className="space-y-1 p-2">
                    <div className="h-12 rounded bg-linear-to-br from-amber-200 to-rose-300" />
                    <p className="text-[11px] text-slate-700">성수 카페 사진</p>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 rounded-t-xl bg-white p-2 shadow-[0_-2px_8px_rgba(0,0,0,0.08)]">
                    <p className="font-semibold text-slate-900">공유</p>
                    <p className="text-[11px] text-slate-600">메시지 · 메일 · 링크 복사</p>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-fig-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="relative h-32 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200">
                  <div className="space-y-1 p-2">
                    <div className="h-12 rounded bg-linear-to-br from-amber-200 to-rose-300" />
                    <p className="text-[11px] text-slate-700">성수 카페 사진</p>
                  </div>
                  <div className="thumb-anim thumb-sx-fig-dim absolute inset-0 bg-slate-900/45" />
                  <div className="thumb-anim thumb-sx-fig-sheet absolute inset-x-0 bottom-0 rounded-t-xl bg-white p-2 shadow-[0_-2px_8px_rgba(0,0,0,0.08)]">
                    <p className="font-semibold text-slate-900">공유</p>
                    <p className="text-[11px] text-slate-600">메시지 · 메일 · 링크 복사</p>
                  </div>
                  <span
                    className="thumb-anim thumb-sx-fig-share absolute right-2 bottom-2 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] text-white"
                    style={{ opacity: 0 }}
                  >
                    공유
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-fig-cursor" />
      </div>
    </ThumbStage>
  );
}
