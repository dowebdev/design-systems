import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Naver Map card-region grouping toggle in LawOfCommonRegionDemo. */
export function LawOfCommonRegionThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-law-of-common-region contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">네이버 지도</span>
          <span>카드 영역 분리</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 text-[5.5px]">
          {[false, true].map((boxed) => (
            <div
              key={String(boxed)}
              className={`thumb-anim ${boxed ? "thumb-creg-b" : "thumb-creg-a"} absolute inset-0 flex flex-col justify-between p-[5px]`}
              style={{ opacity: boxed ? 1 : 0 }}
            >
              <div className="grid grid-cols-2 rounded bg-slate-200 p-[1.5px] text-center text-[5px]">
                {["경계 없음", "카드 영역 분리"].map((label, i) => (
                  <span
                    key={label}
                    className={
                      boxed === (i === 1)
                        ? "rounded bg-white py-[1.5px] font-semibold"
                        : "py-[1.5px]"
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div style={{ zoom: 0.53 }}>
                <div className="overflow-hidden rounded-lg bg-emerald-50 text-[11px]">
                  <div className="relative flex h-7 items-center justify-center overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-9 w-2 -skew-x-12 bg-white"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-4 h-1.5 -rotate-3 bg-white"
                    />
                    <b className="relative rounded-full bg-emerald-700 px-2 text-white">
                      ● 성수 로스터리
                    </b>
                  </div>
                  <div className="rounded-t-lg border-t border-slate-200 bg-slate-100 px-2 py-1.5">
                    <div className="mx-auto mb-1 h-0.5 w-6 rounded-full bg-slate-300" />
                    <div
                      className={
                        boxed
                          ? "rounded border border-slate-200 bg-white px-2 py-1"
                          : "border border-transparent px-2 py-1"
                      }
                    >
                      <b>성수 로스터리</b>
                      <span className="ml-2 text-[10px] text-emerald-700">
                        영업 중 · 21:00 마감
                      </span>
                    </div>
                    <div
                      className={
                        boxed
                          ? "mt-1 rounded border border-slate-200 bg-white px-2 py-1"
                          : "mt-1 border border-transparent px-2 py-1"
                      }
                    >
                      <p className="flex items-center justify-between">
                        <b>도보 길찾기</b>
                        <span className="text-emerald-700">6분</span>
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-600">
                        출발 · 성수역 3번 출구 → 도착 · 성수 로스터리
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <ThumbCursor motion="thumb-creg-cursor" />
      </div>
    </ThumbStage>
  );
}
