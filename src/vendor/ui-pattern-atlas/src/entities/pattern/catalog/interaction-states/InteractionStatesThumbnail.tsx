import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as InteractionStatesDemo: 한 가지 모양 → 상태마다 다르게. */
export function InteractionStatesThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-interaction-states contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-interaction-states-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">한 가지 모양</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-interaction-states-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">상태마다 다르게</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-interaction-states-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <div className="grid grid-cols-2 gap-1.5">
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white">
                    기본
                  </span>
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white">
                    올렸을 때
                  </span>
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white">
                    누를 때
                  </span>
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white">
                    비활성
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-interaction-states-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <div className="grid grid-cols-2 gap-1.5">
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-600 text-white">
                    기본
                  </span>
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold bg-blue-700 text-white">
                    올렸을 때
                  </span>
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold scale-95 bg-blue-800 text-white">
                    누를 때
                  </span>
                  <span className="inline-block rounded-lg py-1.5 text-center text-xs font-semibold bg-slate-200 text-slate-500">
                    비활성
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-interaction-states-cursor" />
      </div>
    </ThumbStage>
  );
}
