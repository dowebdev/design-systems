import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 유튜브 example in AffordanceDemo: 선만 있음 → 둥근 손잡이, then its key action. */
export function AffordanceThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-aff contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">유튜브</span>
          <span>둥근 손잡이</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-aff-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">선만 있음</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-aff-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">둥근 손잡이</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-aff-off col-start-1 row-start-1">
                <div className="space-y-2">
                  <div className="grid h-20 place-items-center rounded-lg bg-slate-800 text-sm text-white">
                    ▶
                  </div>
                  <div className="relative h-1 rounded-full bg-slate-300">
                    <span className="absolute inset-y-0 left-0 w-[38%] rounded-full bg-red-600" />
                  </div>
                  <p className="text-[11px] text-slate-500">1:24 / 3:40</p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-aff-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <div className="grid h-20 place-items-center rounded-lg bg-slate-800 text-sm text-white">
                    ▶
                  </div>
                  <div className="relative my-[5px] h-1 rounded-full bg-slate-300">
                    <span className="thumb-anim thumb-sx-aff-fill absolute inset-y-0 left-0 w-[38%] rounded-full bg-red-600" />
                    <span className="thumb-anim thumb-sx-aff-knob absolute top-1/2 left-[38%] size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600 shadow" />
                  </div>
                  <p className="grid text-[11px] text-slate-500">
                    <span className="thumb-anim thumb-sx-aff-t1 col-start-1 row-start-1">
                      1:24 / 3:40
                    </span>
                    <span
                      className="thumb-anim thumb-sx-aff-t2 col-start-1 row-start-1"
                      style={{ opacity: 0 }}
                    >
                      2:45 / 3:40
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-aff-cursor" />
      </div>
    </ThumbStage>
  );
}
