import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as ConfirmshamingDemo: the action on the dark pattern side, then on the fair side. */
export function ConfirmshamingThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-confirmshaming contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-cfs-sa absolute inset-0 rounded bg-rose-50 ring-1 ring-rose-300" />
            <span className="relative text-rose-800">다크 패턴</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-cfs-sb absolute inset-0 rounded bg-emerald-50 ring-1 ring-emerald-300"
              style={{ opacity: 0 }}
            />
            <span className="relative text-emerald-800">바른 방법</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-cfs-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>
              <span className="mt-2.5 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                쿠폰 받기
              </span>
              <div className="-mx-1.5 mt-2 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  죄책감 유도 문구
                </span>
                <span className="inline-block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-center text-xs font-medium text-slate-700">
                  아니요, 저는 제값 다 낼게요
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-cfs-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-rose-50/80 p-1.5 ring-1 ring-rose-300">
                <span className="mb-1 inline-block rounded bg-rose-600 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  죄책감 유도 문구
                </span>
                <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800">
                  제값 다 내겠다고 답하고 나서야 창이 닫혔어요
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-cfs-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">첫 구매 10% 할인 쿠폰 받기</p>
              <span className="mt-2.5 inline-block w-full rounded-lg bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-white">
                쿠폰 받기
              </span>
              <div className="-mx-1.5 mt-2 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  중립적인 거절 문구
                </span>
                <span className="inline-block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-center text-xs font-medium text-slate-700">
                  괜찮아요
                </span>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-cfs-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <div className="-mx-1.5 rounded-xl bg-emerald-50/80 p-1.5 ring-1 ring-emerald-300">
                <span className="mb-1 inline-block rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-white">
                  중립적인 거절 문구
                </span>
                <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                  쿠폰 없이 계속 둘러봐요
                </p>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-cfs-cursor" />
      </div>
    </ThumbStage>
  );
}
