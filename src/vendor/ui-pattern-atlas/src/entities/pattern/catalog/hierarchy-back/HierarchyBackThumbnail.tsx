import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same flow as HierarchyBackDemo: opened wireless via notification → ← 이어폰 → ← 음향 along IA. */
export function HierarchyBackThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-hierarchy-back contents">
        <div className="absolute top-[5px] left-[22px] h-[102px] w-[132px] overflow-hidden rounded-md border border-slate-200 bg-white">
          {/* Step 1 (representative frame): deep-linked wireless earbuds with parent ← 이어폰 */}
          <div className="thumb-anim thumb-hierb-s1 absolute inset-0 flex flex-col bg-white">
            <div className="flex h-[18px] items-center justify-between border-b border-slate-100 px-[6px]">
              <span className="text-[6px] font-medium text-slate-700">← 이어폰</span>
              <span className="text-[5px] text-slate-400">4단계</span>
            </div>
            <div className="flex-1 px-[6px] pt-[5px]">
              <span className="inline-block rounded-full bg-amber-50 px-[4px] py-[1px] text-[4.8px] font-medium text-amber-800">
                알림으로 바로 열림
              </span>
              <p className="mt-[3px] text-[8px] font-semibold text-slate-900">무선 이어폰</p>
              <p className="mt-[3px] text-[5.2px] leading-[7.5px] text-slate-600">
                진입 경로와 무관하게 상위 목록으로 이동해요.
              </p>
            </div>
            <p className="flex h-[16px] items-center truncate border-t border-slate-100 bg-slate-50 px-[5px] text-[4.8px] text-slate-500">
              계층: 홈 › 음향 › 이어폰 ›{" "}
              <span className="ml-[2px] font-semibold text-blue-700">무선 이어폰</span>
            </p>
          </div>

          {/* Step 2: 이어폰 (parent category) */}
          <div className="thumb-anim thumb-hierb-s2 absolute inset-0 flex flex-col bg-white opacity-0">
            <div className="flex h-[18px] items-center justify-between border-b border-slate-100 px-[6px]">
              <span className="text-[6px] font-medium text-slate-700">← 음향</span>
              <span className="text-[5px] text-slate-400">3단계</span>
            </div>
            <div className="flex-1 px-[6px] pt-[7px]">
              <p className="text-[8px] font-semibold text-slate-900">이어폰</p>
              <p className="mt-[4px] flex items-center justify-between rounded border border-slate-200 px-[5px] py-[2.5px] text-[5.5px] text-slate-700">
                <span>무선 이어폰</span>
                <span className="text-slate-400">›</span>
              </p>
              <p className="mt-[4px] text-[5px] text-slate-500">
                상위 계층으로 한 단계 올라왔어요.
              </p>
            </div>
            <p className="flex h-[16px] items-center truncate border-t border-slate-100 bg-slate-50 px-[5px] text-[4.8px] text-slate-500">
              계층: 홈 › 음향 › <span className="ml-[2px] font-semibold text-blue-700">이어폰</span>
            </p>
          </div>

          {/* Step 3: 음향 (grandparent category) */}
          <div className="thumb-anim thumb-hierb-s3 absolute inset-0 flex flex-col bg-white opacity-0">
            <div className="flex h-[18px] items-center justify-between border-b border-slate-100 px-[6px]">
              <span className="text-[6px] font-medium text-slate-700">← 홈</span>
              <span className="text-[5px] text-slate-400">2단계</span>
            </div>
            <div className="flex-1 px-[6px] pt-[7px]">
              <p className="text-[8px] font-semibold text-slate-900">음향</p>
              <p className="mt-[4px] flex items-center justify-between rounded border border-slate-200 px-[5px] py-[2.5px] text-[5.5px] text-slate-700">
                <span>이어폰</span>
                <span className="text-slate-400">›</span>
              </p>
              <p className="mt-[4px] text-[5px] text-slate-500">
                상위 계층으로 한 단계 올라왔어요.
              </p>
            </div>
            <p className="flex h-[16px] items-center truncate border-t border-slate-100 bg-slate-50 px-[5px] text-[4.8px] text-slate-500">
              계층: 홈 › <span className="ml-[2px] font-semibold text-blue-700">음향</span>
            </p>
          </div>
        </div>
        <ThumbCursor motion="thumb-hierb-cursor" />
      </div>
    </ThumbStage>
  );
}
