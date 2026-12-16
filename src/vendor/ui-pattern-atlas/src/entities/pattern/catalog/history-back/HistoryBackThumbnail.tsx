import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same flow as HistoryBackDemo: 휴대용 케이스 → ← 무선 이어폰 → ← 검색, popping the visit trail. */
export function HistoryBackThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-history-back contents">
        <div className="absolute top-[5px] left-[22px] h-[102px] w-[132px] overflow-hidden rounded-md border border-slate-200 bg-white">
          {/* Step 1 (representative frame): 휴대용 케이스 with visit stack 검색 → 무선 이어폰 → 휴대용 케이스 */}
          <div className="thumb-anim thumb-histb-s1 absolute inset-0 flex flex-col bg-white">
            <div className="flex h-[18px] items-center justify-between border-b border-slate-100 px-[6px]">
              <span className="text-[6px] font-medium text-slate-700">← 무선 이어폰</span>
              <span className="text-[5px] text-slate-400">기록 3단계</span>
            </div>
            <div className="flex-1 px-[6px] pt-[7px]">
              <p className="text-[8px] font-semibold text-slate-900">휴대용 케이스</p>
              <p className="mt-[4px] text-[5.5px] leading-[8px] text-slate-600">
                방문 기록 순서대로 직전 화면으로 되돌아가요.
              </p>
            </div>
            <p className="flex h-[16px] items-center truncate border-t border-slate-100 bg-slate-50 px-[5px] text-[4.8px] text-slate-500">
              방문 기록: 검색 → 무선 이어폰 →{" "}
              <span className="ml-[2px] font-semibold text-blue-700">휴대용 케이스</span>
            </p>
          </div>

          {/* Step 2: 무선 이어폰 after popping 휴대용 케이스 */}
          <div className="thumb-anim thumb-histb-s2 absolute inset-0 flex flex-col bg-white opacity-0">
            <div className="flex h-[18px] items-center justify-between border-b border-slate-100 px-[6px]">
              <span className="text-[6px] font-medium text-slate-700">← 검색</span>
              <span className="text-[5px] text-slate-400">기록 2단계</span>
            </div>
            <div className="flex-1 px-[6px] pt-[7px]">
              <p className="text-[8px] font-semibold text-slate-900">무선 이어폰</p>
              <p className="mt-[4px] text-[5px] text-slate-400">함께 본 상품</p>
              <p className="mt-[2px] flex items-center justify-between rounded border border-slate-200 px-[5px] py-[2.5px] text-[5.5px] text-slate-700">
                <span>휴대용 케이스</span>
                <span className="text-slate-400">›</span>
              </p>
            </div>
            <p className="flex h-[16px] items-center truncate border-t border-slate-100 bg-slate-50 px-[5px] text-[4.8px] text-slate-500">
              방문 기록: 검색 →{" "}
              <span className="ml-[2px] font-semibold text-blue-700">무선 이어폰</span>
            </p>
          </div>

          {/* Step 3: 검색 after popping 무선 이어폰 */}
          <div className="thumb-anim thumb-histb-s3 absolute inset-0 flex flex-col bg-white opacity-0">
            <div className="flex h-[18px] items-center justify-between border-b border-slate-100 px-[6px]">
              <span className="text-[6px] font-medium text-slate-300">← 이전</span>
              <span className="text-[5px] text-slate-400">기록 1단계</span>
            </div>
            <div className="flex-1 px-[6px] pt-[7px]">
              <p className="text-[8px] font-semibold text-slate-900">검색</p>
              <div className="mt-[4px] space-y-[3px]">
                <p className="flex items-center justify-between rounded border border-slate-200 px-[5px] py-[2px] text-[5.5px] text-slate-700">
                  <span>무선 이어폰</span>
                  <span className="text-slate-400">›</span>
                </p>
                <p className="flex items-center justify-between rounded border border-slate-200 px-[5px] py-[2px] text-[5.5px] text-slate-700">
                  <span>휴대용 케이스</span>
                  <span className="text-slate-400">›</span>
                </p>
              </div>
            </div>
            <p className="flex h-[16px] items-center truncate border-t border-slate-100 bg-slate-50 px-[5px] text-[4.8px] text-slate-500">
              방문 기록: <span className="ml-[2px] font-semibold text-blue-700">검색</span>
            </p>
          </div>
        </div>
        <ThumbCursor motion="thumb-histb-cursor" />
      </div>
    </ThumbStage>
  );
}
