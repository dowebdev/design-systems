import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ROWS = [
  { actor: "이도윤", action: "님이 '3분기 보고서'에 댓글을 남겼어요", time: "2분 전" },
  { actor: "박서연", action: "님이 '출시 일정'을 수정했어요", time: "15분 전" },
  { actor: "최민준", action: "님이 '디자인 시안'을 올렸어요", time: "1시간 전" },
] as const;

function Row({
  actor,
  action,
  time,
  top,
  motion,
}: {
  readonly actor: string;
  readonly action: string;
  readonly time: string;
  readonly top: number;
  readonly motion: string;
}) {
  return (
    <span className={`thumb-anim ${motion} absolute left-[8px] flex gap-[5px]`} style={{ top }}>
      <span className="grid size-[16px] shrink-0 place-items-center rounded-full bg-slate-200 text-[5.5px] font-semibold text-slate-700">
        {actor.slice(-2)}
      </span>
      <span>
        <span className="block text-[6.5px] leading-[9px] whitespace-nowrap">
          <strong className="font-semibold">{actor}</strong>
          {action}
        </span>
        <span className="block text-[5.5px] leading-[8px] text-slate-500">{time}</span>
      </span>
    </span>
  );
}

/** Same feed as ActivityFeedDemo: 새 활동 1개 adds 김하늘's share on top and the rest move down. */
export function ActivityFeedThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-activity-feed contents">
        <span className="thumb-anim thumb-feed-pill absolute top-[6px] left-[64px] rounded-full bg-blue-600 px-[6px] py-[1px] text-[6.5px] font-medium whitespace-nowrap text-white">
          새 활동 1개
        </span>
        <Row
          actor="김하늘"
          action="님이 '3분기 보고서'를 공유했어요"
          time="방금 전"
          top={22}
          motion="thumb-feed-new opacity-0"
        />
        {ROWS.map((row, index) => (
          <Row key={row.actor} {...row} top={22 + index * 22} motion="thumb-feed-down" />
        ))}
        <ThumbCursor motion="thumb-feed-cursor" />
      </div>
    </ThumbStage>
  );
}
