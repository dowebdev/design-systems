import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Figma button component color and radius customization in IkeaEffectDemo. */
export function IkeaEffectThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-ikea-effect contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">피그마</span>
          <span className="grid">
            <span className="thumb-anim thumb-ikea-start col-start-1 row-start-1 opacity-0">
              내 버튼 컴포넌트
            </span>
            <span className="thumb-anim thumb-ikea-reset col-start-1 row-start-1 text-right text-blue-700 underline">
              기본값으로 되돌리기
            </span>
          </span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 text-[6px]">
          {["start", "color", "radius", "placed"].map((phase) => {
            const rounded = phase === "radius" || phase === "placed";
            const placed = phase === "placed";
            const accent =
              phase === "start"
                ? { className: "bg-indigo-600", label: "인디고" }
                : { className: "bg-emerald-600", label: "에메랄드" };
            return (
              <div
                key={phase}
                className={`thumb-anim thumb-ikea-${phase} absolute inset-0 flex flex-col justify-between p-[5px]`}
                style={{ opacity: placed ? 1 : 0 }}
              >
                <div style={{ zoom: 0.54 }}>
                  <div className="overflow-hidden rounded-md border border-zinc-300 bg-zinc-100">
                    <div className="flex items-center justify-between bg-zinc-800 px-2 py-1 text-[10px] font-semibold text-white">
                      <span>Drafts / UI Kit</span>
                      <span>내 버튼 컴포넌트</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 p-2">
                      {["◇ Button", "Frame 02"].map((label, i) => (
                        <div key={label} className="min-w-0">
                          <p className="mb-0.5 text-[10px] font-semibold text-violet-700">
                            {label}
                          </p>
                          <div
                            className={
                              i === 0
                                ? "grid h-9 place-items-center border border-violet-500 bg-white"
                                : "grid h-9 place-items-center border border-zinc-300 bg-white"
                            }
                          >
                            {i === 0 || placed ? (
                              <span
                                className={`px-2 py-0.5 text-[11px] font-semibold text-white ${accent.className} ${rounded ? "rounded-full" : "rounded-sm"}`}
                              >
                                저장
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-violet-700">
                                인스턴스 추가
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-[2px] text-[5px]">
                  {["인디고", "에메랄드", "앰버", "둥글게"].map((label) => (
                    <span
                      key={label}
                      className={`rounded border px-[4px] py-[2px] ${label === "둥글게" ? "ml-auto" : ""} ${label === accent.label || (label === "둥글게" && rounded) ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white"}`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <ThumbCursor motion="thumb-hm-ikea-cursor" />
      </div>
    </ThumbStage>
  );
}
