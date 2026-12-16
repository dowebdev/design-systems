import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as UserJourneyMapDemo: the action on the 화면 순서만 side, then on the 느낌과 불편 side. */
export function UserJourneyMapThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-user-journey-map contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-ujm-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300" />
            <span className="relative whitespace-nowrap text-slate-700">화면 순서만</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-ujm-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-blue-800">느낌과 불편</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-ujm-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">장보기 여정</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  화면 순서만 적음
                </span>
                <p className="flex items-center gap-1 text-xs text-slate-700">
                  홈 → 검색 → 상품 상세 →
                  <span className="inline-block text-center rounded border border-slate-300 bg-white px-1.5 text-xs">
                    결제
                  </span>
                </p>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-ujm-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">장보기 여정</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  화면 순서만 적음
                </span>
                <p className="flex items-center gap-1 text-xs text-slate-700">
                  홈 → 검색 → 상품 상세 →<span className="font-semibold text-slate-900">결제</span>
                </p>
              </div>
              <p className="mt-2.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
                결제에서 무슨 일이 있었는지는 알 수 없어요
              </p>
            </div>
            <div
              className="thumb-anim thumb-dp-ujm-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">장보기 여정</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  단계마다 느낌과 불편을 적음
                </span>
                <div className="grid grid-cols-[32px_1fr_1fr_1fr] gap-x-1.5 gap-y-1 text-xs text-slate-700">
                  <span className="text-slate-500">단계</span>
                  <span className="font-semibold">찾기</span>
                  <span className="font-semibold">고르기</span>
                  <span className="inline-block rounded border border-slate-300 bg-white text-left font-semibold">
                    결제
                  </span>
                  <span className="text-slate-500">느낌</span>
                  <span>기대</span>
                  <span>헷갈림</span>
                  <span className="text-rose-700">불안</span>
                  <span className="text-slate-500">불편</span>
                  <span>-</span>
                  <span>-</span>
                  <span className="text-slate-700">배송비 추가</span>
                </div>
              </div>
            </div>
            <div
              className="thumb-anim thumb-dp-ujm-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">장보기 여정</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  단계마다 느낌과 불편을 적음
                </span>
                <div className="grid grid-cols-[32px_1fr_1fr_1fr] gap-x-1.5 gap-y-1 text-xs text-slate-700">
                  <span className="text-slate-500">단계</span>
                  <span className="font-semibold">찾기</span>
                  <span className="font-semibold">고르기</span>
                  <span className="rounded bg-rose-100 font-semibold">결제</span>
                  <span className="text-slate-500">느낌</span>
                  <span>기대</span>
                  <span>헷갈림</span>
                  <span className="text-rose-700 rounded bg-rose-100">불안</span>
                  <span className="text-slate-500">불편</span>
                  <span>-</span>
                  <span>-</span>
                  <span className="rounded bg-rose-100">배송비 추가</span>
                </div>
              </div>
              <p className="mt-2 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800">
                결제에서 배송비가 갑자기 붙어 불안해져요
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-ujm-cursor" />
      </div>
    </ThumbStage>
  );
}
