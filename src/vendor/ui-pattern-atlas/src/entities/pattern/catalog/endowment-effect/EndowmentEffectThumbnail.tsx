import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function PremiumCard({ watched }: { readonly watched: number }) {
  return (
    <div className="space-y-1.5 rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-slate-900">내 Premium</span>
        <span className="rounded bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold text-red-700">
          체험 중
        </span>
      </div>
      <p className="text-[11px] text-slate-700">
        광고 없이 본 영상 {watched}개 · 오프라인 저장 2개
      </p>
      <p className="text-[11px] text-slate-500">12월 28일부터 월 14,900원 결제</p>
      <p className="w-full rounded bg-red-600 px-2 py-1 text-center text-[11px] font-semibold text-white">
        광고 없이 재생
      </p>
    </div>
  );
}

/** Replays the 유튜브 프리미엄 example in EndowmentEffectDemo: 체험 전 안내 → 내 이용권으로 체험, then 광고 없이 재생. */
export function EndowmentEffectThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-end contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">유튜브 프리미엄</span>
          <span>내 이용권으로 체험</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-end-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">체험 전 안내</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-end-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">내 이용권으로 체험</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-end-off col-start-1 row-start-1">
                <div className="space-y-1.5 rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
                  <span className="font-semibold text-slate-900">YouTube Premium</span>
                  <p className="text-[11px] text-slate-700">광고 없는 재생 · 오프라인 저장</p>
                  <p className="text-[11px] text-slate-500">월 14,900원</p>
                  <p className="w-full rounded bg-red-600 px-2 py-1 text-center text-[11px] font-semibold text-white">
                    1개월 무료 체험
                  </p>
                </div>
              </div>
              <div
                className="thumb-anim thumb-sx-end-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <PremiumCard watched={12} />
              </div>
              <div
                className="thumb-anim thumb-sx-end-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <PremiumCard watched={13} />
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-end-cursor" />
      </div>
    </ThumbStage>
  );
}
