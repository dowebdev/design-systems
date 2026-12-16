import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as HeuristicEvaluationDemo: the action on the 느낌으로 side, then on the 원칙과 심각도 side. */
export function HeuristicEvaluationThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-heuristic-evaluation contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-hev-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300" />
            <span className="relative whitespace-nowrap text-slate-700">느낌으로</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-hev-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-blue-800">원칙과 심각도</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-hev-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  근거 없는 감상
                </span>
                <p className="text-xs text-slate-600">사진 업로드 화면을 살펴봐요</p>
              </div>
              <span className="inline-block mt-2 w-full flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                메모 추가
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-hev-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  근거 없는 감상
                </span>
                <ul className="space-y-1 text-xs text-slate-700">
                  <li>버튼이 좀 별로예요</li>
                </ul>
              </div>
              <span className="inline-block mt-2 w-full flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                메모 추가
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-hev-d2 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  근거 없는 감상
                </span>
                <ul className="space-y-1 text-xs text-slate-700">
                  <li>버튼이 좀 별로예요</li>
                  <li>색이 어색한 것 같아요</li>
                </ul>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-hev-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  원칙, 위치, 심각도
                </span>
                <p className="text-xs text-slate-600">사진 업로드 화면을 살펴봐요</p>
              </div>
              <span className="inline-block mt-2 w-full flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                메모 추가
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-hev-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  원칙, 위치, 심각도
                </span>
                <ul className="space-y-1 text-xs text-slate-700">
                  <li className="flex items-center justify-between gap-2">
                    <span>시스템 상태 · 업로드 진행이 안 보여요</span>
                    <span className="shrink-0 rounded bg-rose-100 px-1.5 text-[10px] font-semibold text-rose-800">
                      심각도 3
                    </span>
                  </li>
                </ul>
              </div>
              <span className="inline-block mt-2 w-full flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                메모 추가
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-hev-g2 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">리뷰 메모</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  원칙, 위치, 심각도
                </span>
                <ul className="space-y-1 text-xs text-slate-700">
                  <li className="flex items-center justify-between gap-2">
                    <span>시스템 상태 · 업로드 진행이 안 보여요</span>
                    <span className="shrink-0 rounded bg-rose-100 px-1.5 text-[10px] font-semibold text-rose-800">
                      심각도 3
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>오류 예방 · 지난 날짜도 골라져요</span>
                    <span className="shrink-0 rounded bg-amber-100 px-1.5 text-[10px] font-semibold text-amber-800">
                      심각도 2
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-hev-cursor" />
      </div>
    </ThumbStage>
  );
}
