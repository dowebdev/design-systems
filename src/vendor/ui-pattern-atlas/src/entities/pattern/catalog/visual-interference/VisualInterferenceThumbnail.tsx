import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as VisualInterferenceDemo: the action on the dark pattern side, then on the fair side. */
export function VisualInterferenceThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-visual-interference contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-vin-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-vin-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-vin-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  거절을 흐리고 작게
                </span>
                <span className="inline-block text-center w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                  프리미엄 시작하기
                </span>
                <span className="inline-block mt-1.5 w-full text-center text-[10px] text-slate-300">
                  무료로 계속
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-vin-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  거절을 흐리고 작게
                </span>
                <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                  한참 찾은 끝에 무료로 계속 써요
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-vin-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  두 선택을 같은 모양으로
                </span>
                <div className="flex gap-1.5">
                  <span className="inline-block flex-1 rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                    무료로 계속
                  </span>
                  <span className="inline-block text-center flex-1 rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white">
                    프리미엄 시작하기
                  </span>
                </div>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-vin-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">프리미엄으로 바꿀까요?</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  두 선택을 같은 모양으로
                </span>
                <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                  무료로 계속 써요
                </p>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-vin-cursor" />
      </div>
    </ThumbStage>
  );
}
