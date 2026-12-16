import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 우버 example in TeslersLawDemo: 직접 입력 → 자동 감지, then its key action. */
export function TeslersLawThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-tes contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">우버</span>
          <span>자동 감지</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-tes-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">직접 입력</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-tes-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">자동 감지</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-tes-off col-start-1 row-start-1">
                <div className="space-y-1 text-[11px] text-slate-600">
                  <p className="rounded border border-slate-300 bg-white px-2 py-1">
                    출발 시·구·동 입력
                  </p>
                  <p className="rounded border border-slate-300 bg-white px-2 py-1">
                    출발 상세 위치 입력
                  </p>
                  <p className="rounded border border-slate-300 bg-white px-2 py-1">
                    목적지 주소 입력
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-tes-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="text-[11px] text-emerald-700">
                    현재 위치 자동 감지 · 강남역 2번 출구
                  </p>
                  <p className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-semibold text-slate-400">
                    어디로 갈까요?
                  </p>
                  <div className="flex gap-1.5">
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] ring-1 ring-slate-200">
                      성수역
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] ring-1 ring-slate-200">
                      서울숲
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-tes-s1 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="text-[11px] text-emerald-700">
                    현재 위치 자동 감지 · 강남역 2번 출구
                  </p>
                  <p className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-semibold text-slate-900">
                    성수역
                  </p>
                  <p className="rounded-md bg-slate-900 px-2.5 py-1.5 text-[11px] text-white">
                    우버 X 호출 중 · 4분 뒤 도착
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-tes-cursor" />
      </div>
    </ThumbStage>
  );
}
