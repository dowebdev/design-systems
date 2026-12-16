import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 토스 example in CognitiveLoadDemo: 한 화면에 전부 → 하나씩 묻기, then its key action. */
export function CognitiveLoadThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-cog contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">토스</span>
          <span>하나씩 묻기</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-cog-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">한 화면에 전부</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-cog-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">하나씩 묻기</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-cog-off col-start-1 row-start-1">
                <div className="space-y-1">
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    받는 분 은행
                  </p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">계좌번호</p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">보낼 금액</p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    받는 분에게 표시
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-cog-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <p className="text-[11px] text-slate-500">1 / 3</p>
                  <p className="text-base font-bold text-slate-900">누구에게 보낼까요?</p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    계좌번호 입력
                  </p>
                  <p className="w-full rounded-md bg-blue-600 py-1.5 text-center font-semibold text-white">
                    다음
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-cog-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <p className="text-[11px] text-slate-500">2 / 3</p>
                  <p className="text-base font-bold text-slate-900">얼마를 보낼까요?</p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">금액 입력</p>
                  <p className="w-full rounded-md bg-blue-600 py-1.5 text-center font-semibold text-white">
                    다음
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-cog-cursor" />
      </div>
    </ThumbStage>
  );
}
