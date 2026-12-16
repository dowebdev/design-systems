import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 지메일 example in NielsenHeuristicsDemo: 바로 전송 → 실행취소 제공, then its key action. */
export function NielsenHeuristicsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-nie contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">지메일</span>
          <span>실행취소 제공</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-nie-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">바로 전송</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-nie-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">실행취소 제공</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-nie-off col-start-1 row-start-1">
                <div className="space-y-2">
                  <div className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    <p className="text-[11px] text-slate-500">받는 사람: 팀 전체</p>
                    <p className="font-semibold text-slate-900">제목: 회의 자료</p>
                  </div>
                  <p className="flex items-center justify-between rounded-md bg-slate-800 px-2.5 py-2 text-[11px] text-white">
                    메일을 보냈어요
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-nie-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <div className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    <p className="text-[11px] text-slate-500">받는 사람: 팀 전체</p>
                    <p className="font-semibold text-slate-900">제목: 회의 자료</p>
                  </div>
                  <p className="flex items-center justify-between rounded-md bg-slate-800 px-2.5 py-2 text-[11px] text-white">
                    메일을 보냈어요
                    <span className="font-semibold text-sky-300">실행취소</span>
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-nie-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <div className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">
                    <p className="text-[11px] text-slate-500">받는 사람: 팀 전체</p>
                    <p className="font-semibold text-slate-900">제목: 회의 자료</p>
                  </div>
                  <p className="flex items-center justify-between rounded-md bg-slate-800 px-2.5 py-2 text-[11px] text-white">
                    보내기를 취소했어요
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-nie-cursor" />
      </div>
    </ThumbStage>
  );
}
