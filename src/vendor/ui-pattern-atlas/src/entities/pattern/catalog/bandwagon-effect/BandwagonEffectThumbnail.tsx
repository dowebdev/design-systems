import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Musinsa no-rank vs surge-badge-with-fit toggle in BandwagonEffectDemo. */
export function BandwagonEffectThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-bandwagon-effect contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">무신사</span>
          <span>급상승 + 맞는 체형</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 text-[5.5px]">
          <div
            className="thumb-anim thumb-bandw-a absolute inset-0 flex flex-col justify-between p-[6px]"
            style={{ opacity: 0 }}
          >
            <div className="grid grid-cols-2 gap-[2px] rounded bg-slate-200/80 p-[1.5px] text-[5px]">
              <span className="rounded bg-white py-[1.5px] text-center font-semibold">
                순위 표시 없음
              </span>
              <span className="py-[1.5px] text-center text-slate-600">급상승 + 맞는 체형</span>
            </div>
            <div className="rounded border border-slate-200 bg-white p-[5px]">
              <p className="font-semibold text-slate-900">오버핏 후드 집업 · 59,000원</p>
              <p className="mt-[2px] text-[4.8px] text-slate-500">코튼 100% · 실측 치수 보기</p>
            </div>
          </div>
          <div className="thumb-anim thumb-bandw-b absolute inset-0 flex flex-col justify-between p-[6px]">
            <div className="grid grid-cols-2 gap-[2px] rounded bg-slate-200/80 p-[1.5px] text-[5px]">
              <span className="py-[1.5px] text-center text-slate-600">순위 표시 없음</span>
              <span className="rounded bg-white py-[1.5px] text-center font-semibold">
                급상승 + 맞는 체형
              </span>
            </div>
            <div className="rounded border border-amber-200 bg-white p-[5px]">
              <span className="inline-block rounded bg-amber-100 px-[4px] py-[1px] text-[4.8px] font-semibold text-amber-900">
                실시간 급상승 1위 · 오늘 2,400명 구매
              </span>
              <p className="mt-[2px] font-semibold text-slate-900">오버핏 후드 집업 · 59,000원</p>
              <p className="mt-[2px] text-[4.8px] text-slate-500">코튼 100% · 실측 치수 보기</p>
              <p className="mt-[1px] text-[4.8px] font-medium text-slate-700">
                어깨 넓은 체형에 추천 · 평소보다 한 치수 작게
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-bandw-cursor" />
      </div>
    </ThumbStage>
  );
}
