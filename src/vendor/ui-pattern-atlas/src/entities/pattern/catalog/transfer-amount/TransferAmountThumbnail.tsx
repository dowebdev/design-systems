import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const QUICK = ["+1만", "+5만", "+10만", "전액"] as const;
const STEPS = [
  { amount: "100,000", read: "10만 원", motion: "thumb-amount-s1" },
  { amount: "200,000", read: "20만 원", motion: "thumb-amount-s2" },
  { amount: "250,000", read: "25만 원", motion: "thumb-amount-s3" },
] as const;

/** Same amount as TransferAmountDemo: +10만 twice, then +5만 passes the 200,000원 balance. */
export function TransferAmountThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-transfer-amount contents">
        <span className="absolute top-[6px] left-[12px] text-[7px] text-slate-500">보낼 금액</span>
        <span className="absolute top-[7px] right-[12px] text-[6px] whitespace-nowrap text-slate-500">
          잔액 200,000원
        </span>
        <span className="absolute top-[18px] left-[12px] h-[22px] w-[152px] border-b-2 border-slate-200">
          <span className="thumb-anim thumb-amount-zero absolute top-[1px] left-0 text-[15px] font-semibold text-slate-300">
            0
          </span>
          {STEPS.map((step, index) => (
            <span
              key={step.amount}
              className={`thumb-anim ${step.motion} absolute top-[1px] left-0 text-[15px] font-semibold opacity-0 ${index === 2 ? "text-rose-600" : ""}`}
            >
              {step.amount}
            </span>
          ))}
          <span className="absolute top-[5px] right-0 text-[10px] font-medium text-slate-700">
            원
          </span>
        </span>
        {STEPS.map((step) => (
          <span
            key={step.read}
            className={`thumb-anim ${step.motion} absolute top-[44px] left-[12px] text-[7px] text-slate-500 opacity-0`}
          >
            {step.read}
          </span>
        ))}
        <span className="thumb-anim thumb-amount-s3 absolute top-[53px] left-[12px] text-[7px] text-rose-700 opacity-0">
          잔액보다 많아요
        </span>
        {QUICK.map((label, index) => (
          <span
            key={label}
            style={{ left: 12 + index * 39 }}
            className="absolute top-[66px] grid h-[15px] w-[36px] place-items-center rounded-[3px] bg-slate-100 text-[7px]"
          >
            {label}
          </span>
        ))}
        <span className="thumb-anim thumb-amount-send absolute top-[88px] left-[12px] grid h-[16px] w-[152px] place-items-center rounded-[4px] bg-blue-600 text-[7.5px] font-medium text-white">
          보내기
        </span>
        <ThumbCursor motion="thumb-amount-cursor" />
      </div>
    </ThumbStage>
  );
}
