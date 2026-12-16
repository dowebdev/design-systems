import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ROWS = [
  { title: "주문하신 상품이 출발했어요", time: "방금 전", top: 20 },
  { title: "쿠폰이 도착했어요", time: "5분 전", top: 48 },
  { title: "리뷰에 답글이 달렸어요", time: "어제", top: 76 },
] as const;

/** Same notifications as RelativeTimeDemo: tapping 5분 전 shows the exact time, tapping again goes back. */
export function RelativeTimeThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-relative-time contents">
        <span className="absolute top-[10px] left-[8px] h-[92px] w-[160px] rounded-[6px] border border-slate-200" />
        <span className="absolute top-[38px] left-[9px] h-px w-[158px] bg-slate-100" />
        <span className="absolute top-[66px] left-[9px] h-px w-[158px] bg-slate-100" />
        {ROWS.map((row) => (
          <span
            key={row.title}
            className="absolute left-[16px] text-[7px] whitespace-nowrap text-slate-800"
            style={{ top: row.top }}
          >
            {row.title}
          </span>
        ))}
        <span className="absolute top-[21px] right-[16px] text-[6.5px] whitespace-nowrap text-slate-500">
          방금 전
        </span>
        <span className="thumb-anim thumb-reltime-relative absolute top-[49px] right-[16px] text-[6.5px] whitespace-nowrap text-slate-500">
          5분 전
        </span>
        <span className="thumb-anim thumb-reltime-exact absolute top-[49px] right-[16px] text-[6.5px] whitespace-nowrap text-slate-500 opacity-0">
          12월 3일 오후 2:55
        </span>
        <span className="absolute top-[77px] right-[16px] text-[6.5px] whitespace-nowrap text-slate-500">
          어제
        </span>
        <ThumbCursor motion="thumb-reltime-cursor" />
      </div>
    </ThumbStage>
  );
}
