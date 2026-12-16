import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as DisguisedAdsDemo: the action on the dark pattern side, then on the fair side. */
export function DisguisedAdsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-disguised-ads contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-dad-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-dad-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-dad-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">회의록.pdf</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  광고가 진짜 버튼처럼 위장
                </span>
                <span className="inline-block text-center w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-bold text-white">
                  다운로드
                </span>
                <span className="inline-block text-center mt-1 text-[11px] text-slate-400 underline">
                  파일 받기 (2.1MB)
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-dad-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">회의록.pdf</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  광고가 진짜 버튼처럼 위장
                </span>
                <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                  광고 페이지로 이동했어요 · 파일은 받지 못했어요
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-dad-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">회의록.pdf</p>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                다운로드 (2.1MB)
              </span>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  광고 라벨·영역 분리
                </span>
                <p className="text-xs text-slate-600">
                  <b className="mr-1 rounded bg-slate-200 px-1 text-[10px] text-slate-700">광고</b>{" "}
                  클라우드 저장 공간 100GB
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-dad-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">회의록.pdf</p>
              <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                회의록.pdf를 받았어요
              </p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  광고 라벨·영역 분리
                </span>
                <p className="text-xs text-slate-600">
                  <b className="mr-1 rounded bg-slate-200 px-1 text-[10px] text-slate-700">광고</b>{" "}
                  클라우드 저장 공간 100GB
                </p>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-dad-cursor" />
      </div>
    </ThumbStage>
  );
}
