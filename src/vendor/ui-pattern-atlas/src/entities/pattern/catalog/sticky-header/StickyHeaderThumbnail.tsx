import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same list as StickyHeaderDemo: starts below the summary banner, then docks at top on scroll. */
export function StickyHeaderThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-sticky-header contents">
        <div className="absolute inset-x-[19px] top-[8px] h-[96px] overflow-hidden rounded-md border border-slate-200 bg-white">
          <ul
            className="thumb-anim thumb-sh-list pt-[18px] text-[6px]"
            style={{ transform: "translateY(16px)" }}
          >
            {Array.from({ length: 10 }, (_, index) => (
              <li
                key={index}
                className="h-[14px] border-b border-slate-100 px-[7px] leading-[14px] text-slate-700"
              >
                주문 {2026 - index}번 · {index % 3 === 0 ? "배송 중" : "배송 완료"}
              </li>
            ))}
          </ul>
          <p
            className="thumb-anim thumb-sh-banner absolute inset-x-0 top-0 flex h-[16px] items-center border-b border-slate-100 bg-slate-50 px-[7px] text-[5.5px] text-slate-600"
            style={{ transform: "translateY(0)" }}
          >
            이번 달 주문 14건
          </p>
          <p
            className="thumb-anim thumb-sh-header absolute inset-x-0 top-0 flex h-[18px] items-center justify-between border-b border-slate-200 bg-white px-[7px] text-[7px] font-semibold"
            style={{ transform: "translateY(16px)" }}
          >
            주문 내역
            <span className="rounded-sm border border-slate-200 px-[3px] text-[5px] font-normal">
              필터 ▾
            </span>
          </p>
        </div>
        <ThumbCursor motion="thumb-sh-cursor" />
      </div>
    </ThumbStage>
  );
}
