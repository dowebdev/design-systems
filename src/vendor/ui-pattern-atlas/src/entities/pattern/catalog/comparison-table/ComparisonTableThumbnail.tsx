import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ROWS = [
  { label: "가격", values: ["59,000원", "89,000원", "129,000원"], motion: "" },
  { label: "무게", values: ["4.5g", "4.5g", "4.5g"], motion: "thumb-comptable-same" },
  { label: "배터리", values: ["6시간", "8시간", "8시간"], motion: "thumb-comptable-up1" },
  { label: "방수", values: ["IPX4", "IPX4", "IPX4"], motion: "thumb-comptable-same" },
  { label: "노이즈 캔슬링", values: ["없음", "있음", "있음"], motion: "thumb-comptable-up2" },
  { label: "충전 단자", values: ["USB-C", "USB-C", "USB-C"], motion: "thumb-comptable-same" },
] as const;

/** Same earphones as ComparisonTableDemo: 차이점만 보기 hides the rows that match, leaving price, battery and noise cancelling. */
export function ComparisonTableThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-comparison-table contents">
        <span className="absolute top-[5px] left-[8px] grid size-[8px] place-items-center rounded-[2px] border border-slate-400">
          <span className="thumb-anim thumb-comptable-check size-[4px] rounded-[1px] bg-blue-600 opacity-0" />
        </span>
        <span className="absolute top-[4px] left-[20px] text-[7px] whitespace-nowrap text-slate-700">
          차이점만 보기
        </span>
        <span className="absolute top-[18px] left-[8px] flex w-[160px] border-b border-slate-200 pb-[2px] text-[6.5px] font-semibold">
          <span className="w-[46px]" />
          <span className="w-[38px] text-center">베이직</span>
          <span className="w-[38px] text-center">플러스</span>
          <span className="w-[38px] text-center">프로</span>
        </span>
        {ROWS.map((row, index) => (
          <span
            key={row.label}
            className={`absolute left-[8px] flex h-[13px] w-[160px] items-center border-b border-slate-100 text-[6px] ${
              row.motion ? `thumb-anim ${row.motion}` : ""
            }`}
            style={{ top: 29 + index * 13 }}
          >
            <span className="w-[46px] whitespace-nowrap text-slate-500">{row.label}</span>
            {row.values.map((value, column) => (
              <span key={column} className="w-[38px] text-center whitespace-nowrap">
                {value}
              </span>
            ))}
          </span>
        ))}
        <ThumbCursor motion="thumb-comptable-cursor" />
      </div>
    </ThumbStage>
  );
}
