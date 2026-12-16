import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const TIMES = [
  { time: "12:40", motion: "thumb-audio-t0" },
  { time: "12:41", motion: "thumb-audio-t1" },
  { time: "13:11", motion: "thumb-audio-t2" },
  { time: "13:12", motion: "thumb-audio-t3" },
] as const;

/** Same episode as AudioPlayerDemo: play from 12:40, then +30 skips ahead. */
export function AudioPlayerThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-audio-player contents">
        <span className="absolute top-[8px] left-[14px] text-[8px] font-semibold">
          디자인 수다 42화
        </span>
        <span className="absolute top-[20px] left-[14px] text-[6.5px] text-slate-500">
          좋은 빈 화면 만들기
        </span>
        <span className="absolute top-[40px] left-[14px] h-[3px] w-[148px] rounded-full bg-slate-200">
          <span
            style={{ transform: "scaleX(0.5)" }}
            className="thumb-anim thumb-audio-fill absolute top-0 left-0 h-full w-full origin-left rounded-full bg-violet-600"
          />
        </span>
        <span className="absolute top-[47px] left-[14px] text-[6px] text-slate-500">
          {TIMES.map((item, index) => (
            <span
              key={item.time}
              className={`thumb-anim ${item.motion} ${index === 0 ? "" : "absolute top-0 left-0 opacity-0"}`}
            >
              {item.time}
            </span>
          ))}
        </span>
        <span className="absolute top-[47px] right-[14px] text-[6px] text-slate-500">25:20</span>
        <span className="absolute top-[72px] left-[46px] grid size-[22px] place-items-center text-[7px] font-medium text-slate-700">
          -15
        </span>
        <span className="absolute top-[68px] left-[76px] grid size-[24px] place-items-center rounded-full bg-violet-600 text-white">
          <svg viewBox="0 0 20 20" className="size-[10px] fill-current">
            <path className="thumb-anim thumb-audio-play" d="M6 3.5v13l10.5-6.5z" />
            <path
              className="thumb-anim thumb-audio-pause opacity-0"
              d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z"
            />
          </svg>
        </span>
        <span className="absolute top-[72px] left-[108px] grid size-[22px] place-items-center text-[7px] font-medium text-slate-700">
          +30
        </span>
        <ThumbCursor motion="thumb-audio-cursor" />
      </div>
    </ThumbStage>
  );
}
