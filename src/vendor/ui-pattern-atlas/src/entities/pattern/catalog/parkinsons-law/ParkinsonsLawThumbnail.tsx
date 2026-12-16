import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 구글 캘린더 example in ParkinsonsLawDemo: 기본 60분 → 기본 30분, then its key action. */
export function ParkinsonsLawThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-par contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">구글 캘린더</span>
          <span>기본 30분</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-par-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">기본 60분</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-par-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">기본 30분</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-par-off col-start-1 row-start-1">
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">주간 디자인 리뷰</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      60분 슬롯
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-700">오후 2:00 – 3:00 (60분)</p>
                  <p className="text-[11px] text-slate-500">안건 2개 · 시안 검토, 출시 일정</p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-par-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">주간 디자인 리뷰</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      30분 슬롯
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-700">오후 2:00 – 2:30 (30분)</p>
                  <p className="w-full rounded bg-blue-600 px-2 py-1 text-center text-[11px] font-semibold text-white">
                    30분 일정 저장
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-par-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">주간 디자인 리뷰</span>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      30분 슬롯
                    </span>
                  </div>
                  <p className="rounded-md bg-blue-50 px-2 py-1.5 text-[11px] font-semibold text-blue-800">
                    오후 2:00 – 2:30 · 예약 완료
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-par-cursor" />
      </div>
    </ThumbStage>
  );
}
