import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as RoachMotelDemo: the action on the dark pattern side, then on the fair side. */
export function RoachMotelThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-roach-motel contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-roa-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-roa-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-roa-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">구독 중 · 월 9,900원</p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                앱에서 1번 눌러 가입
              </p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  전화 해지만 흐리게 안내
                </span>
                <span className="block text-left text-[11px] text-slate-400 underline">
                  해지하기
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-roa-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">구독 중 · 월 9,900원</p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                앱에서 1번 눌러 가입
              </p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  전화 해지만 흐리게 안내
                </span>
                <p className="text-[11px] text-slate-400">
                  해지는 고객센터(평일 10~17시)로 전화해 주세요
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-roa-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">구독 중 · 월 9,900원</p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                앱에서 1번 눌러 가입
              </p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  가입한 화면에서 바로 해지
                </span>
                <span className="inline-block w-full rounded-lg border border-slate-300 bg-white py-1.5 text-center text-xs font-medium text-slate-700">
                  구독 해지
                </span>
                <p className="mt-1.5 text-xs text-slate-600">
                  다음 결제일 12월 1일까지 이용할 수 있어요
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-roa-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">구독 중 · 월 9,900원</p>
              <p className="mt-0.5 text-[11px] leading-tight text-slate-500">
                앱에서 1번 눌러 가입
              </p>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  가입한 화면에서 바로 해지
                </span>
                <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                  해지했어요 · 12월 1일까지 이용할 수 있어요
                </p>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-roa-cursor" />
      </div>
    </ThumbStage>
  );
}
