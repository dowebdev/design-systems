import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as FocusIndicatorDemo: 표시 없음 → 두꺼운 테두리. */
export function FocusIndicatorThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-focus-indicator contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-focus-indicator-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">표시 없음</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-focus-indicator-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">두꺼운 테두리</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-focus-indicator-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-xs text-slate-500">Tab으로 '다음'에 왔어요</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <div className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-500">
                  이메일
                </div>
                <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full">
                  다음
                </span>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-focus-indicator-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <p className="text-xs text-slate-500">Tab으로 '다음'에 왔어요</p>
              <div className="mt-2.5 rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <div className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-500">
                  이메일
                </div>
                <span className="inline-block rounded-lg bg-blue-600 py-1.5 text-center text-xs font-semibold text-white mt-2 w-full ring-2 ring-blue-600 ring-offset-2">
                  다음
                </span>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-focus-indicator-cursor" />
      </div>
    </ThumbStage>
  );
}
