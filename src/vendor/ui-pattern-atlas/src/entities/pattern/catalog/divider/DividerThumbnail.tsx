import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ROWS = [
  { label: "주문 내역", top: 27 },
  { label: "찜한 상품", top: 39 },
  { label: "알림 설정", top: 58 },
  { label: "고객센터", top: 70 },
  { label: "로그아웃", top: 89 },
] as const;

/** Same menu as DividerDemo: 구분선 보기 turns the lines between groups off, then on again. */
export function DividerThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-divider contents">
        <span className="absolute top-[7px] left-[12px] grid size-[9px] place-items-center rounded-[2px] border border-slate-400">
          <span className="thumb-anim thumb-divider-line size-[5px] rounded-[1px] bg-blue-600" />
        </span>
        <span className="absolute top-[6px] left-[25px] text-[7px] whitespace-nowrap text-slate-700">
          구분선 보기
        </span>
        <span className="absolute top-[22px] left-[12px] h-[84px] w-[152px] rounded-[6px] border border-slate-200" />
        {ROWS.map((row) => (
          <span
            key={row.label}
            className="absolute left-[22px] text-[7px] whitespace-nowrap text-slate-800"
            style={{ top: row.top }}
          >
            {row.label}
          </span>
        ))}
        <span className="thumb-anim thumb-divider-line absolute top-[53px] left-[13px] h-px w-[150px] bg-slate-300" />
        <span className="thumb-anim thumb-divider-line absolute top-[84px] left-[13px] h-px w-[150px] bg-slate-300" />
        <ThumbCursor motion="thumb-divider-cursor" />
      </div>
    </ThumbStage>
  );
}
