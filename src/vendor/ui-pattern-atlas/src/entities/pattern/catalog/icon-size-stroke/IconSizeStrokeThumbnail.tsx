import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as IconSizeStrokeDemo: 제각각 → 한 격자로. */
export function IconSizeStrokeThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-icon-size-stroke contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-icon-size-stroke-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">제각각</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-icon-size-stroke-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">한 격자로</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-icon-size-stroke-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <div className="flex h-14 items-end justify-around">
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-4 text-slate-800"
                      aria-hidden="true"
                    >
                      <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
                    </svg>
                    <span className="text-[11px] text-slate-600">홈</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-7 text-slate-800"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="M20 20l-4-4" />
                    </svg>
                    <span className="text-[11px] text-slate-600">검색</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-5 text-slate-800"
                      aria-hidden="true"
                    >
                      <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
                      <path d="M10 20a2 2 0 0 0 4 0" />
                    </svg>
                    <span className="text-[11px] text-slate-600">알림</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-icon-size-stroke-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <div className="flex h-14 items-end justify-around">
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6 text-slate-800"
                      aria-hidden="true"
                    >
                      <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
                    </svg>
                    <span className="text-[11px] text-slate-600">홈</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6 text-slate-800"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="M20 20l-4-4" />
                    </svg>
                    <span className="text-[11px] text-slate-600">검색</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-6 text-slate-800"
                      aria-hidden="true"
                    >
                      <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z" />
                      <path d="M10 20a2 2 0 0 0 4 0" />
                    </svg>
                    <span className="text-[11px] text-slate-600">알림</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-icon-size-stroke-cursor" />
      </div>
    </ThumbStage>
  );
}
