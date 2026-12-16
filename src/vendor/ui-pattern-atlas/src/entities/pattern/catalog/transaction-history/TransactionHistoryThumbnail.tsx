import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const FILTERS = ["전체", "입금", "출금"] as const;

function Row({
  title,
  amount,
  top,
  motion,
}: {
  readonly title: string;
  readonly amount: string;
  readonly top: number;
  readonly motion: string;
}) {
  return (
    <span
      style={{ top }}
      className={`thumb-anim ${motion} absolute left-[12px] flex w-[152px] justify-between text-[7.5px]`}
    >
      <span>{title}</span>
      <span className={`font-medium ${amount.startsWith("+") ? "text-blue-600" : ""}`}>
        {amount}
      </span>
    </span>
  );
}

/** Same history as TransactionHistoryDemo: 입금 keeps only 급여 and 김하늘 under their dates. */
export function TransactionHistoryThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-transaction-history contents">
        {FILTERS.map((label, index) => (
          <span
            key={label}
            style={{ left: 12 + index * 31 }}
            className="absolute top-[8px] grid h-[14px] w-[28px] place-items-center overflow-hidden rounded-full border border-slate-300 text-[7px]"
          >
            {label}
            {index < 2 ? (
              <span
                className={`thumb-anim ${index === 0 ? "thumb-txhist-all" : "thumb-txhist-in opacity-0"} absolute inset-0 grid place-items-center bg-slate-900 text-white`}
              >
                {label}
              </span>
            ) : null}
          </span>
        ))}
        <span className="absolute top-[30px] left-[12px] text-[6.5px] font-medium text-slate-500">
          12월 3일
        </span>
        <Row title="망원 시장" amount="-12,000원" top={40} motion="thumb-txhist-out" />
        <Row title="급여" amount="+2,850,000원" top={54} motion="thumb-txhist-up1" />
        <span className="thumb-anim thumb-txhist-up1 absolute top-[70px] left-[12px] text-[6.5px] font-medium text-slate-500">
          12월 2일
        </span>
        <Row title="성수 카페" amount="-6,500원" top={80} motion="thumb-txhist-out" />
        <Row title="김하늘" amount="+30,000원" top={94} motion="thumb-txhist-up2" />
        <ThumbCursor motion="thumb-txhist-cursor" />
      </div>
    </ThumbStage>
  );
}
