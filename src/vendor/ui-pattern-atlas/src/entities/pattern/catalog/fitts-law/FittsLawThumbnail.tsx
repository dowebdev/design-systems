import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the YouTube video player scene in FittsLawDemo: large center play + wide +10s vs tiny corner button. */
export function FittsLawThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-fitts-law contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">유튜브</span>
          <span className="relative h-[8px] w-[36px] text-right">
            <span
              className="thumb-anim thumb-dk-fitts-law-paused-label absolute inset-0"
              style={{ opacity: 0 }}
            >
              일시정지
            </span>
            <span className="thumb-anim thumb-dk-fitts-law-playing-label absolute inset-0 font-semibold text-red-600">
              재생 중
            </span>
          </span>
        </div>
        <div className="absolute top-[20px] left-[12px] flex h-[86px] w-[152px] flex-col justify-between overflow-hidden rounded-[10px] bg-slate-950 p-[7px] text-white">
          <div className="flex items-center justify-between text-[5px] text-slate-300 tabular-nums">
            <span className="relative h-[7px] w-[42px]">
              <span
                className="thumb-anim thumb-dk-fitts-law-t1 absolute inset-0"
                style={{ opacity: 0 }}
              >
                01:10
              </span>
              <span className="thumb-anim thumb-dk-fitts-law-t2 absolute inset-0 text-white">
                01:20
              </span>
            </span>
            <span>08:40</span>
          </div>
          <div className="flex items-center gap-[5px]">
            <span className="grid h-[40px] flex-1 place-items-center rounded-[7px] bg-white/10 text-[5.5px] font-semibold text-slate-200">
              -10초
            </span>
            <span className="thumb-anim thumb-dk-fitts-law-center-btn relative grid size-[28px] shrink-0 place-items-center rounded-full bg-white text-slate-950">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className="thumb-anim thumb-dk-fitts-law-play-icon absolute size-[12px]"
                style={{ opacity: 0 }}
              >
                <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />
              </svg>
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className="thumb-anim thumb-dk-fitts-law-pause-icon absolute size-[12px]"
              >
                <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />
              </svg>
            </span>
            <span className="relative grid h-[40px] flex-1 place-items-center overflow-hidden rounded-[7px] bg-white/10 text-[5.5px] font-semibold text-slate-200">
              <span className="thumb-anim thumb-dk-fitts-law-skip-flash absolute inset-0 bg-white/25" />
              <span className="relative">+10초</span>
            </span>
          </div>
          <div className="flex items-center gap-[5px] border-t border-white/10 pt-[4px]">
            <span className="grid size-[10px] shrink-0 place-items-center rounded-[2px] bg-white/20">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className="size-[6px]"
              >
                <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />
              </svg>
            </span>
            <span className="relative h-[2.5px] flex-1 overflow-hidden rounded-full bg-white/20">
              <span className="thumb-anim thumb-dk-fitts-law-progress block h-full w-[38%] origin-left rounded-full bg-red-500" />
            </span>
            <span className="text-[4.5px] text-slate-400">구석</span>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-fitts-law-cursor" />
      </div>
    </ThumbStage>
  );
}
