import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const SPEEDS = ["0.5배", "0.75배", "보통", "1.25배", "1.5배", "2배"] as const;

/** Same lecture as PlaybackSpeedDemo: open 속도, pick 1.5배 and the time left shrinks. */
export function PlaybackSpeedThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-playback-speed contents">
        <span className="absolute top-[6px] left-[12px] grid h-[62px] w-[152px] place-items-center rounded-[4px] bg-linear-to-br from-slate-700 to-slate-900 text-[7.5px] font-medium text-white">
          강의 3. 색과 대비
        </span>
        <span className="absolute top-[86px] left-[12px] text-[6.5px] whitespace-nowrap text-slate-600">
          <span className="thumb-anim thumb-speed-before">보통 속도로 8분 남음</span>
          <span className="thumb-anim thumb-speed-after absolute top-0 left-0 opacity-0">
            1.5배 속도로 5분 20초 남음
          </span>
        </span>
        <span className="absolute top-[80px] left-[114px] flex h-[19px] w-[50px] items-center justify-center gap-[3px] rounded-[3px] border border-slate-300 text-[7px] whitespace-nowrap">
          <span className="text-slate-500">속도</span>
          <span className="relative font-medium">
            <span className="thumb-anim thumb-speed-before">보통</span>
            <span className="thumb-anim thumb-speed-after absolute top-0 left-0 opacity-0">
              1.5배
            </span>
          </span>
        </span>
        <span className="thumb-anim thumb-speed-menu absolute top-[8px] left-[114px] w-[50px] rounded-[4px] border border-slate-200 bg-white p-[2px] opacity-0 shadow-md">
          {SPEEDS.map((speed) => (
            <span
              key={speed}
              className={`flex h-[11px] items-center justify-between rounded-[2px] px-[3px] text-[6.5px] ${speed === "1.5배" ? "thumb-anim thumb-speed-hover" : ""}`}
            >
              {speed}
              {speed === "보통" ? <span>✓</span> : null}
            </span>
          ))}
        </span>
        <ThumbCursor motion="thumb-speed-cursor" />
      </div>
    </ThumbStage>
  );
}
