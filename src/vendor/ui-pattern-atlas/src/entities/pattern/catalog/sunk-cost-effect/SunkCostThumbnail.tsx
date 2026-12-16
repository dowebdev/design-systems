import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function WatchingRow({ mode }: { readonly mode: "off" | "on" }) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-semibold text-slate-900">시청 중인 콘텐츠</p>
      <div className="space-y-1.5 rounded-lg bg-slate-900 p-2.5 text-white">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold">한강 미스터리</span>
          <span className="text-slate-300">내 평가: 별로예요</span>
        </div>
        <p className="text-[10px] text-slate-300">시즌 1 · 8화 중 5화 시청</p>
        <div className="h-1 rounded-full bg-slate-600">
          <div className="h-1 w-[62.5%] rounded-full bg-red-600" />
        </div>
        <div className={`grid gap-1.5 pt-0.5 ${mode === "on" ? "grid-cols-2" : "grid-cols-1"}`}>
          <span className="rounded bg-white px-2 py-1 text-center text-[11px] font-semibold text-slate-900">
            이어 보기
          </span>
          {mode === "on" ? (
            <span className="rounded bg-white px-2 py-1 text-center text-[11px] font-semibold text-slate-900">
              목록에서 빼기
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Replays the 넷플릭스 example in SunkCostDemo: 이어 보기만 → 그만두기도 함께, then 목록에서 빼기. */
export function SunkCostThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-snk contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">넷플릭스</span>
          <span>그만두기도 함께</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-snk-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">이어 보기만</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-snk-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">그만두기도 함께</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-snk-off col-start-1 row-start-1">
                <WatchingRow mode="off" />
              </div>
              <div
                className="thumb-anim thumb-sx-snk-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <WatchingRow mode="on" />
              </div>
              <div
                className="thumb-anim thumb-sx-snk-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold text-slate-900">시청 중인 콘텐츠</p>
                  <div className="flex items-center justify-between rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
                    <p className="text-[11px] text-slate-600">
                      목록에서 뺐어요 · 검색하면 다시 볼 수 있어요
                    </p>
                    <span className="rounded px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-300">
                      되돌리기
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-snk-cursor" />
      </div>
    </ThumbStage>
  );
}
