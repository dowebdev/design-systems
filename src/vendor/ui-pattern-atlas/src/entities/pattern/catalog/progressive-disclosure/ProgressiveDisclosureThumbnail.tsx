import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Apple Print advanced-options reveal in ProgressiveDisclosureDemo. */
export function ProgressiveDisclosureThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-progressive-disclosure contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">애플</span>
          <span>고급 옵션</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-zinc-300 bg-zinc-50 text-[5.5px]">
          <div style={{ zoom: 0.55 }}>
            <div className="flex items-center justify-between border-b border-zinc-300 bg-zinc-100 px-2 py-1">
              <span aria-hidden="true" className="flex gap-1">
                <i className="size-1.5 rounded-full bg-red-400" />
                <i className="size-1.5 rounded-full bg-amber-400" />
                <i className="size-1.5 rounded-full bg-green-500" />
              </span>
              <b className="text-[10px] text-zinc-700">인쇄</b>
            </div>
          </div>
          <div className="grid grid-cols-[28%_1fr] gap-[3px] p-[3px]">
            <div style={{ zoom: 0.55 }}>
              <div className="flex flex-col items-center justify-center gap-1 rounded bg-zinc-200 px-1 py-2">
                <div className="aspect-[3/4] w-full max-w-16 border border-zinc-300 bg-white px-1.5 py-2 text-[9px] text-zinc-800 shadow-xs">
                  <b>주간 보고</b>
                  <div aria-hidden="true" className="mt-2 h-px bg-zinc-300" />
                  <div aria-hidden="true" className="mt-1 h-px w-2/3 bg-zinc-300" />
                </div>
                <span className="text-[9px] text-zinc-600">1 / 1</span>
              </div>
            </div>
            <div>
              <div className="flex h-[11px] items-center justify-between rounded border border-slate-200 bg-white px-[5px]">
                <span className="text-slate-500">프린터</span>
                <span className="font-medium text-slate-900">거실 프린터</span>
              </div>
              <div className="mt-[3px] flex h-[11px] items-center justify-between rounded border border-slate-200 bg-white px-[5px]">
                <span className="text-slate-500">매수</span>
                <span className="font-medium text-slate-900">1부</span>
              </div>
              <div className="relative mt-[2px] h-[12px]">
                <div className="thumb-anim thumb-ux-progressive-btn-closed absolute inset-0 flex items-center justify-between rounded border border-slate-200 bg-white px-[5px] text-[5px] font-medium text-slate-700">
                  <span>고급 옵션</span>
                  <span>펼치기 ▾</span>
                </div>
                <div
                  className="thumb-anim thumb-ux-progressive-btn-open absolute inset-0 flex items-center justify-between rounded border border-slate-900 bg-slate-900 px-[5px] text-[5px] font-medium text-white"
                  style={{ opacity: 0 }}
                >
                  <span>고급 옵션</span>
                  <span>접기 ▴</span>
                </div>
              </div>
              <div
                className="thumb-anim thumb-ux-progressive-panel mt-[2px] grid grid-cols-2 gap-[3px] text-[5px]"
                style={{ opacity: 0 }}
              >
                <div className="rounded border border-slate-200 bg-white px-[4px] py-[2px]">
                  <span className="block text-[4.5px] text-slate-500">양면 인쇄</span>
                  <span className="font-medium text-slate-900">끔</span>
                </div>
                <div className="rounded border border-slate-200 bg-white px-[4px] py-[2px]">
                  <span className="block text-[4.5px] text-slate-500">배율</span>
                  <span className="font-medium text-slate-900">100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-ux-progressive-cursor" />
      </div>
    </ThumbStage>
  );
}
