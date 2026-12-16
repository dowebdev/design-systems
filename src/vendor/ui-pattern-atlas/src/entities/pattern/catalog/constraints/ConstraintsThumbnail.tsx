import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 에어비앤비 example in ConstraintsDemo: 모두 열림 → 불가 날짜 막기, then its key action. */
export function ConstraintsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-con contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">에어비앤비</span>
          <span>불가 날짜 막기</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-con-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">모두 열림</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-con-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">불가 날짜 막기</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-con-off col-start-1 row-start-1">
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">12월 · 성수 스테이</p>
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                    <span className="rounded py-1 ring-1 ring-slate-200">1</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">2</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">3</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">4</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">5</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">6</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">7</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">8</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">9</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">10</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">11</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">12</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">13</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">14</span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-con-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">12월 · 성수 스테이</p>
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                    <span className="rounded py-1 ring-1 ring-slate-200">1</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">2</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">3</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">4</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">5</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">6</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">7</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">8</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">9</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">10</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">11</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">
                      12
                    </span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">
                      13
                    </span>
                    <span className="rounded py-1 ring-1 ring-slate-200">14</span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-con-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">12월 · 성수 스테이</p>
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                    <span className="rounded py-1 ring-1 ring-slate-200">1</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">2</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">3</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">4</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">5</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">6</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">7</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">8</span>
                    <span className="rounded bg-slate-900 py-1 text-white">9</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">10</span>
                    <span className="rounded py-1 ring-1 ring-slate-200">11</span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">
                      12
                    </span>
                    <span className="rounded bg-slate-100 py-1 text-slate-400 line-through">
                      13
                    </span>
                    <span className="rounded py-1 ring-1 ring-slate-200">14</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-con-cursor" />
      </div>
    </ThumbStage>
  );
}
