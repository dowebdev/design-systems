import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 인스타그램 example in SignifierDemo: 표시 없음 → 점 표시, then its key action. */
export function SignifierThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-sig contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">인스타그램</span>
          <span>점 표시</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-sig-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">표시 없음</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-sig-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">점 표시</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-sig-off col-start-1 row-start-1">
                <div className="space-y-2">
                  <p className="font-semibold text-slate-900">seongsu.cafe</p>
                  <div className="h-20 rounded-lg bg-linear-to-br from-amber-200 to-rose-300" />
                  <p className="text-[11px] text-slate-500">좋아요 128개</p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-sig-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <p className="font-semibold text-slate-900">seongsu.cafe</p>
                  <div className="relative h-20 rounded-lg bg-linear-to-br from-amber-200 to-rose-300">
                    <span className="absolute top-1.5 right-1.5 rounded-full bg-slate-900/60 px-1.5 text-[10px] text-white">
                      1/3
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>좋아요 128개</span>
                    <span className="flex gap-1">
                      <span className="size-1.5 rounded-full bg-blue-500" />
                      <span className="size-1.5 rounded-full bg-slate-300" />
                      <span className="size-1.5 rounded-full bg-slate-300" />
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-sig-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <p className="font-semibold text-slate-900">seongsu.cafe</p>
                  <div className="relative h-20 rounded-lg bg-linear-to-br from-sky-200 to-indigo-300">
                    <span className="absolute top-1.5 right-1.5 rounded-full bg-slate-900/60 px-1.5 text-[10px] text-white">
                      2/3
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>좋아요 128개</span>
                    <span className="flex gap-1">
                      <span className="size-1.5 rounded-full bg-slate-300" />
                      <span className="size-1.5 rounded-full bg-blue-500" />
                      <span className="size-1.5 rounded-full bg-slate-300" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-sig-cursor" />
      </div>
    </ThumbStage>
  );
}
