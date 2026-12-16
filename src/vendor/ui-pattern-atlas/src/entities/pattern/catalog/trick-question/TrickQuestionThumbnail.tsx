import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as TrickQuestionDemo: the action on the dark pattern side, then on the fair side. */
export function TrickQuestionThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-trick-question contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-tri-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-tri-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-tri-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">가입 마지막 단계</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  부정을 겹쳐 뜻이 헷갈림
                </span>
                <div className="flex items-start gap-2 text-sm">
                  <span className="grid size-3.5 shrink-0 place-items-center rounded-[3px] bg-blue-600 text-[9px] text-white">
                    ✓
                  </span>{" "}
                  혜택 소식을 받고 싶지 않다면 체크를 해제하지 마세요
                </div>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-tri-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">가입 마지막 단계</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  부정을 겹쳐 뜻이 헷갈림
                </span>
                <div className="flex items-start gap-2 text-sm">
                  <span className="size-3.5 shrink-0 rounded-[3px] border border-slate-400 bg-white" />{" "}
                  혜택 소식을 받고 싶지 않다면 체크를 해제하지 마세요
                </div>
              </div>
              <p className="mt-2 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                체크를 해제해서 혜택 소식을 받게 됐어요
              </p>
            </div>
            <div
              className="thumb-anim thumb-dp-tri-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">가입 마지막 단계</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  한 번 읽으면 뜻이 분명함
                </span>
                <div className="flex items-start gap-2 text-sm">
                  <span className="size-3.5 shrink-0 rounded-[3px] border border-slate-400 bg-white" />{" "}
                  [선택] 혜택 소식 받기
                </div>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-tri-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">가입 마지막 단계</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  한 번 읽으면 뜻이 분명함
                </span>
                <div className="flex items-start gap-2 text-sm">
                  <span className="grid size-3.5 shrink-0 place-items-center rounded-[3px] bg-blue-600 text-[9px] text-white">
                    ✓
                  </span>{" "}
                  [선택] 혜택 소식 받기
                </div>
              </div>
              <p className="mt-2 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                혜택 소식을 받아요
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-tri-cursor" />
      </div>
    </ThumbStage>
  );
}
