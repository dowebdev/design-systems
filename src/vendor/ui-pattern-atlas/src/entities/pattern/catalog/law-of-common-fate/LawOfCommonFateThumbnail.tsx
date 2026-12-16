import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const APPS = [
  { name: "메모", color: "bg-amber-300", selected: true },
  { name: "사진", color: "bg-rose-400", selected: false },
  { name: "지도", color: "bg-emerald-400", selected: true },
  { name: "날씨", color: "bg-sky-400", selected: false },
] as const;

function AppRow({ mode }: { readonly mode: "off" | "ready" | "moved" }) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-slate-900">선택 2개 · 메모, 지도</span>
        {mode === "off" ? (
          <span className="text-slate-500">메모만 이동 중</span>
        ) : (
          <span className="rounded bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
            {mode === "moved" ? "제자리로" : "함께 옮기기"}
          </span>
        )}
      </div>
      <div className="grid grid-cols-4 gap-2 pt-1.5">
        {APPS.map((app) => {
          const lifted = mode === "off" && app.name === "메모";
          const moving = mode === "moved" && app.selected;
          return (
            <div
              key={app.name}
              className={`grid justify-items-center gap-0.5 text-[10px] text-slate-700 ${
                lifted ? "translate-x-3 -translate-y-3" : ""
              } ${moving ? "thumb-anim thumb-sx-fat-move" : ""}`}
            >
              <span
                className={`size-9 rounded-lg ${app.color} ${lifted || moving ? "shadow-md" : ""}`}
              />
              <span>{app.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Replays the 애플 iOS example in LawOfCommonFateDemo: 하나만 이동 → 묶음 동시 이동, then the picked apps slide together. */
export function LawOfCommonFateThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-fat contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 iOS</span>
          <span>묶음 동시 이동</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-fat-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">하나만 이동</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-fat-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">묶음 동시 이동</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-fat-off col-start-1 row-start-1">
                <AppRow mode="off" />
              </div>
              <div
                className="thumb-anim thumb-sx-fat-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <AppRow mode="ready" />
              </div>
              <div
                className="thumb-anim thumb-sx-fat-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <AppRow mode="moved" />
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-fat-cursor" />
      </div>
    </ThumbStage>
  );
}
