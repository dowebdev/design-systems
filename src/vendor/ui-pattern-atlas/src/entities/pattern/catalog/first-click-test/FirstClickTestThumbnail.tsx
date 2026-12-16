import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as FirstClickTestDemo: the action on the 성공률만 side, then on the 첫 클릭 위치 side. */
export function FirstClickTestThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-first-click-test contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-fct-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300" />
            <span className="relative whitespace-nowrap text-slate-700">성공률만</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-fct-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-blue-800">첫 클릭 위치</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-fct-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">과제: 주문을 취소해 보세요</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  성공률만 기록
                </span>
                <p className="text-xs text-slate-600">참가자 8명이 과제를 마쳤어요</p>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                참가자 결과 보기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fct-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">과제: 주문을 취소해 보세요</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  성공률만 기록
                </span>
                <p className="text-lg font-bold">성공 62%</p>
              </div>
              <p className="mt-2 text-xs text-slate-600">어디서 헤맸는지는 기록하지 않았어요</p>
            </div>
            <div
              className="thumb-anim thumb-dp-fct-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">과제: 주문을 취소해 보세요</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  첫 클릭 위치를 기록
                </span>
                <p className="text-xs text-slate-600">참가자 8명이 과제를 마쳤어요</p>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                참가자 결과 보기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fct-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">과제: 주문을 취소해 보세요</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  첫 클릭 위치를 기록
                </span>
                <div className="space-y-1.5">
                  <div className="grid grid-cols-[88px_1fr_32px] items-center gap-2 text-xs text-slate-700">
                    <span>고객센터</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-slate-300" style={{ width: "48%" }} />
                    </div>
                    <span className="text-right">48%</span>
                  </div>
                  <div className="grid grid-cols-[88px_1fr_32px] items-center gap-2 text-xs text-slate-700">
                    <span>마이페이지</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-slate-300" style={{ width: "31%" }} />
                    </div>
                    <span className="text-right">31%</span>
                  </div>
                  <div className="grid grid-cols-[88px_1fr_32px] items-center gap-2 text-xs text-slate-700">
                    <span>주문 내역 (정답)</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-blue-600" style={{ width: "21%" }} />
                    </div>
                    <span className="text-right">21%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-fct-cursor" />
      </div>
    </ThumbStage>
  );
}
