import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 스포티파이 example in MappingDemo: 단계 숫자 → 가로 막대, then its key action. */
export function MappingThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-map contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">스포티파이</span>
          <span>가로 막대</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-map-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">단계 숫자</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-map-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">가로 막대</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-map-off col-start-1 row-start-1">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="size-10 rounded bg-linear-to-br from-emerald-300 to-teal-500" />
                    <div>
                      <p className="font-semibold text-slate-900">출근길 플레이리스트</p>
                      <p className="text-[11px] text-slate-500">재생 중</p>
                    </div>
                  </div>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    음량 단계: 3 ▾
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-map-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="size-10 rounded bg-linear-to-br from-emerald-300 to-teal-500" />
                    <div>
                      <p className="font-semibold text-slate-900">출근길 플레이리스트</p>
                      <p className="text-[11px] text-slate-500">재생 중</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span>작게</span>
                    <span className="relative h-1 flex-1 rounded-full bg-slate-300">
                      <span className="thumb-anim thumb-sx-map-fill absolute inset-y-0 left-0 w-3/5 rounded-full bg-emerald-600" />
                      <span className="thumb-anim thumb-sx-map-knob absolute top-1/2 left-3/5 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow ring-1 ring-slate-300" />
                    </span>
                    <span>크게</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-map-cursor" />
      </div>
    </ThumbStage>
  );
}
