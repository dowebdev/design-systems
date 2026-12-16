import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the 듀오링고 example in ReciprocityDemo: 가입부터 → 레슨 먼저, then its key action. */
export function ReciprocityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-rec contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">듀오링고</span>
          <span>레슨 먼저</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-rec-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">가입부터</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-rec-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">레슨 먼저</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-rec-off col-start-1 row-start-1">
                <div className="space-y-1.5">
                  <p className="text-base font-bold text-slate-900">계정을 만들어 주세요</p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">이메일</p>
                  <p className="rounded-md bg-white px-2 py-1.5 ring-1 ring-slate-200">비밀번호</p>
                  <p className="rounded-md bg-lime-600 py-1.5 text-center font-semibold text-white">
                    가입하기
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-rec-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="text-[11px] text-slate-500">첫 레슨</p>
                  <p className="text-base font-bold text-slate-900">‘사과’는 영어로?</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    <span className="rounded-md bg-white py-1.5 text-center ring-1 ring-slate-300">
                      apple
                    </span>
                    <span className="rounded-md bg-white py-1.5 text-center ring-1 ring-slate-300">
                      banana
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-rec-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-1.5">
                  <p className="text-base font-bold text-slate-900">첫 레슨 완료!</p>
                  <p className="text-[11px] text-slate-600">단어 5개를 익혔어요</p>
                  <p className="rounded-md bg-lime-600 py-1.5 text-center font-semibold text-white">
                    진도 저장하려면 프로필 만들기
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-rec-cursor" />
      </div>
    </ThumbStage>
  );
}
