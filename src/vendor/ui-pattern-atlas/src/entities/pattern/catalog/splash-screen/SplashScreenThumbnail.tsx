import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same app as SplashScreenDemo: 동네가게 splash while loading → 오늘의 추천 → 앱 다시 열기. */
export function SplashScreenThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-splash-screen contents">
        {/* The phone keeps SplashScreenDemo's proportions (w-48 × h-72). */}
        <div className="absolute top-[2px] left-[52px] h-[108px] w-[72px] overflow-hidden rounded-[12px] border border-slate-200">
          <div className="thumb-anim thumb-ss-app absolute inset-0 grid content-start gap-[5px] bg-white p-[6px]">
            <b className="text-[9px]">오늘의 추천</b>
            <span className="h-[28px] rounded-[4px] bg-amber-100" />
            <span className="h-[28px] rounded-[4px] bg-sky-100" />
            <span className="justify-self-start rounded-[3px] border border-slate-200 px-[4px] py-[1px] text-[6.5px]">
              앱 다시 열기
            </span>
          </div>
          <div
            className="thumb-anim thumb-ss-splash absolute inset-0 grid place-content-center justify-items-center gap-[8px] bg-slate-900 text-white"
            style={{ opacity: 0 }}
          >
            <span className="size-[24px] rounded-[7px] bg-amber-400" />
            <b className="text-[10px]">동네가게</b>
            <span className="thumb-anim thumb-ss-spin size-[11px] rounded-full border-[1.5px] border-white/30 border-t-white" />
          </div>
        </div>
        <ThumbCursor motion="thumb-ss-cursor" />
      </div>
    </ThumbStage>
  );
}
