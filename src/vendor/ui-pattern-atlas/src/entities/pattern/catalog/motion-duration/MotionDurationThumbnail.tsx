import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as MotionDurationDemo: 모두 600ms → 크기에 맞춤. */
export function MotionDurationThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-motion-duration contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-motion-duration-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">모두 600ms</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-motion-duration-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">크기에 맞춤</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-motion-duration-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <div className="space-y-1.5">
                  <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                    <span>버튼 색</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: "100%" }} />
                    </div>
                    <span className="text-right">600ms</span>
                  </div>
                  <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                    <span>메뉴 열림</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: "100%" }} />
                    </div>
                    <span className="text-right">600ms</span>
                  </div>
                  <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                    <span>화면 전환</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: "100%" }} />
                    </div>
                    <span className="text-right">600ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-motion-duration-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <div className="space-y-1.5">
                  <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                    <span>버튼 색</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: "17%" }} />
                    </div>
                    <span className="text-right">100ms</span>
                  </div>
                  <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                    <span>메뉴 열림</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: "33%" }} />
                    </div>
                    <span className="text-right">200ms</span>
                  </div>
                  <div className="grid grid-cols-[72px_1fr_44px] items-center gap-2 text-xs text-slate-700">
                    <span>화면 전환</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-blue-500" style={{ width: "50%" }} />
                    </div>
                    <span className="text-right">300ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-motion-duration-cursor" />
      </div>
    </ThumbStage>
  );
}
