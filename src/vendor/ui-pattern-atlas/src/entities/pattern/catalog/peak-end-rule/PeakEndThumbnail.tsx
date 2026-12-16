import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Duolingo lesson completion screen in PeakEndDemo: 마지막 문제 제출 → 레슨 완료. */
export function PeakEndThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-peak-end-rule contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">듀오링고</span>
          <span className="relative h-[8px] w-[42px] text-right">
            <span
              className="thumb-anim thumb-dk-peak-end-step1-label absolute inset-0"
              style={{ opacity: 0 }}
            >
              마지막 문제
            </span>
            <span className="thumb-anim thumb-dk-peak-end-step2-label absolute inset-0 font-semibold text-emerald-600">
              레슨 완료!
            </span>
          </span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div
            className="thumb-anim thumb-dk-peak-end-quiz absolute inset-0 flex flex-col justify-between bg-slate-50 p-[8px]"
            style={{ opacity: 0 }}
          >
            <span className="block h-[4px] overflow-hidden rounded-full bg-slate-200">
              <span className="block h-full w-11/12 rounded-full bg-emerald-500" />
            </span>
            <div>
              <span className="block text-[5px] text-slate-500">‘고마워요’를 영어로?</span>
              <span className="mt-[2px] block rounded border border-emerald-500 bg-white px-[5px] py-[2px] text-[6px] font-semibold">
                Thank you
              </span>
            </div>
            <span className="grid h-[18px] place-items-center rounded-[6px] bg-emerald-500 text-[6px] font-bold text-white">
              제출
            </span>
          </div>
          <div className="thumb-anim thumb-dk-peak-end-celebrate absolute inset-0 flex flex-col items-center justify-center gap-[6px] bg-emerald-50 p-[8px] text-center">
            <span className="rounded-full bg-emerald-600 px-[8px] py-[2px] text-[6.5px] font-bold text-white">
              레슨 완료!
            </span>
            <div className="flex gap-[4px] text-[5.5px] font-bold">
              <span className="rounded bg-amber-100 px-[5px] py-[2px] text-amber-800">+20 XP</span>
              <span className="rounded bg-white px-[5px] py-[2px] text-emerald-700">
                7일 연속 학습
              </span>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-peak-end-rule-cursor" />
      </div>
    </ThumbStage>
  );
}
