import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as BreakpointsDemo: 기기마다 → 내용 기준. */
export function BreakpointsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-breakpoints contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-breakpoints-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">기기마다</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-breakpoints-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">내용 기준</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-breakpoints-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <div className="flex flex-wrap gap-1">
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                    360px
                  </span>
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                    375px
                  </span>
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                    390px
                  </span>
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                    412px
                  </span>
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                    430px
                  </span>
                </div>
              </div>
              <p className="text-xs mt-2 text-slate-500">기기가 나올 때마다 늘어나요</p>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-breakpoints-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <div className="flex items-end justify-between">
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className="grid w-12 gap-0.5 rounded border border-slate-300 p-1"
                      style={{ gridTemplateColumns: "repeat(1, 1fr)" }}
                    >
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                    </div>
                    <span className="text-[10px] text-slate-600">640px 미만</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className="grid w-16 gap-0.5 rounded border border-slate-300 p-1"
                      style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
                    >
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                    </div>
                    <span className="text-[10px] text-slate-600">640px부터</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className="grid w-20 gap-0.5 rounded border border-slate-300 p-1"
                      style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
                    >
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                      <div className="h-2.5 rounded-sm bg-blue-200" />
                    </div>
                    <span className="text-[10px] text-slate-600">1024px부터</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-breakpoints-cursor" />
      </div>
    </ThumbStage>
  );
}
