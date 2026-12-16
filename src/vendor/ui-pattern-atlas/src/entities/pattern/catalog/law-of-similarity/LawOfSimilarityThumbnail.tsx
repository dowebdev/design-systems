import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Figma toolbar action-style unification toggle in LawOfSimilarityDemo. */
export function LawOfSimilarityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-law-of-similarity contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">피그마</span>
          <span>역할별 통일</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 text-[5.5px]">
          {[false, true].map((unified) => (
            <div
              key={String(unified)}
              className={`thumb-anim ${unified ? "thumb-siml-b" : "thumb-siml-a"} absolute inset-0 flex flex-col justify-between p-[6px]`}
              style={{ opacity: unified ? 1 : 0 }}
            >
              <div className="grid grid-cols-2 rounded bg-slate-200 p-[1px] text-center text-[5px]">
                {["스타일 혼용", "역할별 통일"].map((label, i) => (
                  <span
                    key={label}
                    className={
                      unified === (i === 1) ? "rounded bg-white py-[2px] font-semibold" : "py-[2px]"
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div style={{ zoom: 0.54 }}>
                <div className="overflow-hidden rounded-lg border border-slate-300 bg-slate-100">
                  <div className="flex items-center justify-between bg-zinc-800 px-2 py-1.5 text-[10px] text-white">
                    <b>Drafts / 랜딩 시안</b>
                    <span className="rounded bg-blue-600 px-2 py-0.5 font-semibold">공유</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-2 py-2">
                    <div className="border border-blue-500 bg-white px-2 py-1 text-[10px] font-medium text-blue-700">
                      Frame 01
                    </div>
                    <div className="flex items-center gap-1 text-[10px]">
                      <span
                        className={
                          unified
                            ? "rounded border border-slate-300 bg-white px-1.5 py-1"
                            : "rounded-full bg-emerald-600 px-1.5 py-1 text-white"
                        }
                      >
                        복사
                      </span>
                      <span
                        className={
                          unified
                            ? "rounded border border-slate-300 bg-white px-1.5 py-1"
                            : "rounded border border-amber-400 bg-amber-50 px-1.5 py-1 text-amber-900"
                        }
                      >
                        내보내기
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <ThumbCursor motion="thumb-siml-cursor" />
      </div>
    </ThumbStage>
  );
}
