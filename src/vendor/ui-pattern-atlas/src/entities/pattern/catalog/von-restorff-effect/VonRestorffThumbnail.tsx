import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Spotify standout green play button scene in VonRestorffDemo. */
export function VonRestorffThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-von-restorff-effect contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">스포티파이</span>
          <span className="relative h-[8px] w-[32px] text-right">
            <span
              className="thumb-anim thumb-dk-von-restorff-status-off absolute inset-0"
              style={{ opacity: 0 }}
            >
              셔플
            </span>
            <span className="thumb-anim thumb-dk-von-restorff-status-on absolute inset-0 font-semibold text-emerald-600">
              재생 중
            </span>
          </span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] bg-slate-900 p-[8px] text-white">
          <div className="flex items-center justify-between">
            <div>
              <b className="block text-[6.5px] leading-tight">집중할 때 듣는 음악</b>
              <span className="text-[5px] text-slate-400">셔플</span>
            </div>
            <span className="thumb-anim thumb-dk-von-restorff-play relative grid size-[20px] place-items-center rounded-full bg-emerald-500 text-slate-950">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className="thumb-anim thumb-dk-von-restorff-icon-play absolute size-[10px]"
                style={{ opacity: 0 }}
              >
                <path d="M6.5 4.5 15.5 10l-9 5.5v-11Z" />
              </svg>
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
                className="thumb-anim thumb-dk-von-restorff-icon-pause absolute size-[10px]"
              >
                <path d="M5.5 4h3v12h-3V4Zm6 0h3v12h-3V4Z" />
              </svg>
            </span>
          </div>
          <div className="mt-[8px] space-y-[3px] text-[5.5px]">
            <div className="relative rounded px-[4px] py-[1.5px] text-slate-300">
              <span className="thumb-anim thumb-dk-von-restorff-track-bg absolute inset-0 rounded bg-white/10" />
              <span className="relative flex justify-between">
                <span className="text-emerald-400">1. 새벽 커피</span>
                <span className="text-[4.5px] text-slate-400">재생 중</span>
              </span>
            </div>
            <div className="px-[4px] py-[1px] text-slate-400">2. 빗소리 로파이</div>
            <div className="px-[4px] py-[1px] text-slate-400">3. 조용한 서재</div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-von-restorff-effect-cursor" />
      </div>
    </ThumbStage>
  );
}
