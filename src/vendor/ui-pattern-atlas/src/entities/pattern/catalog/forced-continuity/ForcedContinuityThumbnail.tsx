import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ForcedContinuityDemo: the action on the dark pattern side, then on the fair side. */
export function ForcedContinuityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-forced-continuity contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-fco-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-fco-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-fco-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">7일 무료 체험</p>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                무료로 시작하기
              </span>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-1.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  버튼 아래 작고 흐린 고지
                </span>
                <p className="text-[10px] text-slate-400">이후 월 14,900원 자동 결제</p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-fco-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">7일 무료 체험</p>
              <p className="mt-2.5 rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                체험 시작 · 12월 1일에 알림 없이 14,900원 결제
              </p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-rose-50/80 ring-1 ring-rose-300 mt-1.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-rose-600 text-white">
                  버튼 아래 작고 흐린 고지
                </span>
                <p className="text-[10px] text-slate-400">이후 월 14,900원 자동 결제</p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-fco-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">7일 무료 체험</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  결제일·금액·사전 알림 명시
                </span>
                <p className="text-sm font-semibold tabular-nums">
                  12월 1일부터 월 14,900원이 결제돼요
                </p>
                <p className="text-xs text-slate-600">
                  결제 하루 전 알림 켜짐 · 설정 &gt; 구독 관리에서 해지
                </p>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                무료로 시작하기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-fco-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">7일 무료 체험</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-emerald-50/80 ring-1 ring-emerald-300 mt-2">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-emerald-700 text-white">
                  결제일·금액·사전 알림 명시
                </span>
                <p className="text-sm font-semibold tabular-nums">
                  12월 1일부터 월 14,900원이 결제돼요
                </p>
                <p className="text-xs text-slate-600">
                  결제 하루 전 알림 켜짐 · 설정 &gt; 구독 관리에서 해지
                </p>
              </div>
              <p className="mt-2.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                체험 시작 · 11월 30일에 결제 알림을 보내요
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-fco-cursor" />
      </div>
    </ThumbStage>
  );
}
