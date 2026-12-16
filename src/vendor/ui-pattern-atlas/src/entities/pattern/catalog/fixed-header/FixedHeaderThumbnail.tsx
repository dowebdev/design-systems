import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same list as FixedHeaderDemo: header stays pinned at the top from the start while orders scroll under it. */
export function FixedHeaderThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-fixed-header contents">
        <div className="absolute inset-x-[19px] top-[8px] h-[96px] overflow-hidden rounded-md border border-slate-200 bg-white">
          <div
            className="thumb-anim thumb-fh-list pt-[18px]"
            style={{ transform: "translateY(-36px)" }}
          >
            <p className="border-b border-slate-100 bg-slate-50 px-[7px] py-[3px] text-[5.5px] text-slate-600">
              이번 달 주문 14건
            </p>
            <ul className="text-[6px]">
              {Array.from({ length: 10 }, (_, index) => (
                <li
                  key={index}
                  className="h-[14px] border-b border-slate-100 px-[7px] leading-[14px] text-slate-700"
                >
                  주문 {2026 - index}번 · {index % 3 === 0 ? "배송 중" : "배송 완료"}
                </li>
              ))}
            </ul>
          </div>
          <p className="thumb-anim thumb-fh-header absolute inset-x-0 top-0 flex h-[18px] items-center justify-between border-b border-slate-200 bg-white px-[7px] text-[7px] font-semibold shadow-sm">
            주문 내역
            <span className="rounded-sm border border-slate-200 px-[3px] text-[5px] font-normal">
              필터 ▾
            </span>
          </p>
        </div>
        <ThumbCursor motion="thumb-fh-cursor" />
      </div>
    </ThumbStage>
  );
}
