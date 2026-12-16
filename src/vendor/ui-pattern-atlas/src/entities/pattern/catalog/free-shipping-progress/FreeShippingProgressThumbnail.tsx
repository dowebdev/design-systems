import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const STEPS = [
  { total: "22,000원", message: "무료배송까지 8,000원 남았어요" },
  { total: "27,000원", message: "무료배송까지 3,000원 남았어요" },
  { total: "39,000원", message: "무료배송이 적용됐어요" },
];

/** Adding the two items updates the banner above the cart. */
export function FreeShippingProgressThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-free-shipping-progress contents">
        <div className="absolute inset-x-[17px] top-[3px] grid gap-[3px] rounded-lg border border-slate-200 bg-white p-[5px] text-[6.5px]">
          <div className="rounded bg-emerald-50 p-[5px]">
            <p className="grid font-semibold tabular-nums">
              {STEPS.map(({ message }, index) => (
                <span
                  key={message}
                  className={`thumb-anim thumb-pfs-s${index} col-start-1 row-start-1 ${index === 2 ? "text-emerald-700" : "opacity-0"}`}
                >
                  {message}
                </span>
              ))}
            </p>
            <span className="mt-[3px] block h-[4px] overflow-hidden rounded-full bg-slate-100">
              <span className="thumb-anim thumb-pfs-bar block h-full origin-left bg-emerald-500" />
            </span>
          </div>
          <p className="flex justify-between">
            장바구니
            <b className="grid tabular-nums">
              {STEPS.map(({ total }, index) => (
                <span
                  key={total}
                  className={`thumb-anim thumb-pfs-s${index} col-start-1 row-start-1 text-right ${index === 2 ? "" : "opacity-0"}`}
                >
                  {total}
                </span>
              ))}
            </b>
          </p>
          {[
            ["수세미", "5,000원"],
            ["행주", "12,000원"],
          ].map(([name, price]) => (
            <p key={name} className="flex h-[15px] items-center justify-between">
              {name} {price}
              <span className="rounded border border-slate-200 px-[3px]">담기</span>
            </p>
          ))}
          <span className="text-[5.5px] text-slate-500 underline">처음부터</span>
        </div>
        <ThumbCursor motion="thumb-pfs-cursor" />
      </div>
    </ThumbStage>
  );
}
