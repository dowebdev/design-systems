import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as SemanticColorDemo: 브랜드 색 하나 → 역할마다 색. */
export function SemanticColorThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-semantic-color contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-cc-semantic-color-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-slate-700">브랜드 색 하나</span>
          </span>
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-cc-semantic-color-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300" />
            <span className="relative whitespace-nowrap text-blue-800">역할마다 색</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200">
          <div
            className="thumb-anim thumb-cc-semantic-color-a absolute inset-0 bg-white p-[6px]"
            style={{ opacity: 0 }}
          >
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-slate-100/80 ring-1 ring-slate-300">
                <div className="space-y-1">
                  <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-blue-50 text-blue-800">
                    <span>저장됐어요</span>
                    <code className="text-[10px]">blue-600</code>
                  </div>
                  <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-blue-50 text-blue-800">
                    <span>결제에 실패했어요</span>
                    <code className="text-[10px]">blue-600</code>
                  </div>
                  <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-blue-50 text-blue-800">
                    <span>곧 만료돼요</span>
                    <code className="text-[10px]">blue-600</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="thumb-anim thumb-cc-semantic-color-b absolute inset-0 bg-white p-[6px]">
            <div style={{ zoom: 0.6 }} className="w-[233px]">
              <div className="rounded-lg p-1.5 bg-blue-50/80 ring-1 ring-blue-300">
                <div className="space-y-1">
                  <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-emerald-50 text-emerald-800">
                    <span>저장됐어요</span>
                    <code className="text-[10px]">success</code>
                  </div>
                  <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-rose-50 text-rose-800">
                    <span>결제에 실패했어요</span>
                    <code className="text-[10px]">danger</code>
                  </div>
                  <div className="flex items-center justify-between rounded-md px-2 py-1 text-xs bg-amber-50 text-amber-900">
                    <span>곧 만료돼요</span>
                    <code className="text-[10px]">warning</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-cc-semantic-color-cursor" />
      </div>
    </ThumbStage>
  );
}
