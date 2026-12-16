import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const LEFT = ["이도윤", "박서연", "최민준", "정유나"] as const;

function Row({
  top,
  left,
  label,
  motion,
}: {
  readonly top: number;
  readonly left: number;
  readonly label: string;
  readonly motion?: string;
}) {
  return (
    <span
      className={`absolute flex items-center gap-[4px] text-[7px] whitespace-nowrap ${motion ? `thumb-anim ${motion}` : ""}`}
      style={{ top, left }}
    >
      <span className="size-[7px] rounded-[2px] border border-slate-400" />
      {label}
    </span>
  );
}

/** Same team as TransferListDemo: tick 이도윤, press › and the name moves to 알림 받을 사람. */
export function TransferListThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-transfer-list contents">
        <span className="absolute top-[10px] left-[8px] h-[94px] w-[68px] rounded-[5px] border border-slate-200" />
        <span className="absolute top-[10px] left-[100px] h-[94px] w-[68px] rounded-[5px] border border-slate-200" />
        <span className="absolute top-[5px] left-[12px] bg-white px-[2px] text-[6px] text-slate-600">
          전체 멤버
        </span>
        <span className="absolute top-[5px] left-[104px] bg-white px-[2px] text-[6px] text-slate-600">
          알림 받을 사람
        </span>
        {LEFT.map((name, index) => (
          <Row
            key={name}
            top={20 + index * 14}
            left={14}
            label={name}
            motion={index === 0 ? "thumb-transfer-leave" : "thumb-transfer-up"}
          />
        ))}
        <span className="thumb-anim thumb-transfer-check absolute top-[22px] left-[15px] size-[5px] rounded-[1px] bg-blue-600 opacity-0" />
        <Row top={20} left={106} label="김하늘" />
        <span className="thumb-anim thumb-transfer-arrive absolute top-[34px] left-[106px] opacity-0">
          <Row top={0} left={0} label="이도윤" />
        </span>
        <span className="absolute top-[40px] left-[81px] grid size-[14px] place-items-center rounded-[3px] border border-slate-300 text-[8px]">
          ›
        </span>
        <span className="absolute top-[58px] left-[81px] grid size-[14px] place-items-center rounded-[3px] border border-slate-300 text-[8px] text-slate-400">
          ‹
        </span>
        <ThumbCursor motion="thumb-transfer-cursor" />
      </div>
    </ThumbStage>
  );
}
