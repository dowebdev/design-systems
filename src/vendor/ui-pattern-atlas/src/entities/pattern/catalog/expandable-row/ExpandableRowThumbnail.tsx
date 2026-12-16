import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ROWS = [
  { date: "12월 1일", total: "38,000원" },
  { date: "11월 24일", total: "12,500원" },
  { date: "11월 9일", total: "89,000원" },
] as const;

/** Same orders as ExpandableRowDemo: the first row opens its items and status, then closes. */
export function ExpandableRowThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-expandable-row contents">
        <span className="absolute top-[6px] left-[10px] text-[7.5px] font-medium">주문 내역</span>
        <span className="absolute top-[20px] left-[10px] flex w-[156px] border-b border-slate-200 pb-[3px] text-[6px] text-slate-500">
          <span className="ml-[16px] w-[50px]">주문일</span>
          <span className="ml-auto">금액</span>
        </span>
        {ROWS.map((row, index) => (
          <span
            key={row.date}
            className={`absolute left-[10px] flex h-[16px] w-[156px] items-center border-b border-slate-100 text-[7px] ${
              index > 0 ? "thumb-anim thumb-exprow-below" : ""
            }`}
            style={{ top: 32 + index * 17 }}
          >
            <span
              className={`w-[16px] text-center text-slate-500 ${index === 0 ? "thumb-anim thumb-exprow-chevron" : ""}`}
            >
              ›
            </span>
            <span className="whitespace-nowrap">{row.date}</span>
            <span className="ml-auto whitespace-nowrap">{row.total}</span>
          </span>
        ))}
        <span className="thumb-anim thumb-exprow-detail absolute top-[49px] left-[10px] flex h-[17px] w-[156px] items-center bg-slate-50 pr-[4px] pl-[16px] text-[6.5px] whitespace-nowrap text-slate-700 opacity-0">
          무선 마우스 1개 · 마우스 패드 1개
          <span className="ml-auto font-medium text-slate-900">배송 완료</span>
        </span>
        <ThumbCursor motion="thumb-exprow-cursor" />
      </div>
    </ThumbStage>
  );
}
