import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ForcedActionDemo: the action on the dark pattern side, then on the fair side. */
export function ForcedActionThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-forced-action contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-fac-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-fac-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-fac-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">주변 맛집 12곳</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  설치해야만 볼 수 있음
                </span>
                <span className="inline-block text-center w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                  목록 보기
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-fac-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">주변 맛집 12곳</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  설치해야만 볼 수 있음
                </span>
                <p className="text-xs text-slate-600">목록을 보려면 앱을 설치해 주세요</p>
                <span className="inline-block text-center mt-2 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                  앱 설치하기
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-fac-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">주변 맛집 12곳</p>
              <div className="mt-1.5 text-sm">
                <span className="block w-full rounded-md px-1 py-1 text-left">
                  성수 칼국수 · 도보 4분
                </span>
                <p className="px-1 py-1">망원 덮밥집 · 도보 9분</p>
              </div>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  목록은 그대로, 앱은 권유만
                </span>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                  <span>앱에서 길 안내도 받아 보세요</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <span className="inline-block rounded-md border border-slate-300 bg-white px-2 py-1 text-center text-xs">
                      앱 열기
                    </span>
                    <span className="inline-block px-1 py-1 text-xs text-slate-500">닫기</span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-fac-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">주변 맛집 12곳</p>
              <p className="mt-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                성수 칼국수 정보를 열었어요
              </p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  목록은 그대로, 앱은 권유만
                </span>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                  <span>앱에서 길 안내도 받아 보세요</span>
                  <div className="flex shrink-0 items-center gap-1">
                    <span className="inline-block rounded-md border border-slate-300 bg-white px-2 py-1 text-center text-xs">
                      앱 열기
                    </span>
                    <span className="inline-block px-1 py-1 text-xs text-slate-500">닫기</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-fac-cursor" />
      </div>
    </ThumbStage>
  );
}
