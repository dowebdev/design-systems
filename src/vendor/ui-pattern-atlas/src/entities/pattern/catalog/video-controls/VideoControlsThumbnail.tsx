import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const TIMES = ["0:00", "0:01", "0:02", "0:03"] as const;

/** Same player as VideoControlsDemo: play starts the clock and the bar, then mute. */
export function VideoControlsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-video-controls contents">
        <span className="absolute top-[10px] left-[8px] h-[92px] w-[160px] overflow-hidden rounded-[5px] bg-linear-to-br from-slate-700 to-slate-900 text-white">
          <span className="absolute top-[6px] left-[7px] text-[7.5px] font-medium">
            한강 야경 타임랩스
          </span>
          <span className="absolute bottom-0 left-0 h-[30px] w-full bg-linear-to-t from-black/75 to-transparent" />
          <svg
            viewBox="0 0 20 20"
            className="absolute top-[73px] left-[6px] size-[12px] fill-current"
          >
            <path className="thumb-anim thumb-vidctl-play" d="M6 3.5v13l10.5-6.5z" />
            <path
              className="thumb-anim thumb-vidctl-pause opacity-0"
              d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z"
            />
          </svg>
          <span className="absolute top-[78px] left-[23px] h-[3px] w-[78px] overflow-hidden rounded-full bg-white/35">
            <span
              style={{ transform: "scaleX(0)" }}
              className="thumb-anim thumb-vidctl-fill block h-full w-full origin-left bg-white"
            />
          </span>
          <span className="absolute top-[75px] left-[105px] text-[6px] whitespace-nowrap">
            {TIMES.map((time, index) => (
              <span
                key={time}
                className={`thumb-anim thumb-vidctl-t${index} absolute top-0 left-0 ${index === 0 ? "" : "opacity-0"}`}
              >
                {time}
              </span>
            ))}
            <span className="invisible">0:00</span> / 0:24
          </span>
          <svg
            viewBox="0 0 20 20"
            className="absolute top-[73px] left-[142px] size-[12px] fill-current"
          >
            <path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" />
            <path
              className="thumb-anim thumb-vidctl-wave"
              d="M13 7a4 4 0 0 1 0 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              className="thumb-anim thumb-vidctl-muted opacity-0"
              d="M13 7.5l4 5M17 7.5l-4 5"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </span>
        <ThumbCursor motion="thumb-vidctl-cursor" />
      </div>
    </ThumbStage>
  );
}
