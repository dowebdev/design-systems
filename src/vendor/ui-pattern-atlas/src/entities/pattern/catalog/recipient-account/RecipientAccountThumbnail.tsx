import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const BANKS = ["가람은행", "누리은행", "새솔은행"] as const;

/** Same lookup as RecipientAccountDemo: type the number, pick 누리은행, check 받는 분 김하늘, 다음. */
export function RecipientAccountThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-recipient-account contents">
        <span className="absolute top-[4px] left-[12px] text-[7px] font-medium">계좌번호</span>
        <span className="absolute top-[13px] left-[12px] h-[15px] w-[152px] rounded-[3px] border border-slate-300">
          <span className="thumb-anim thumb-recipient-number absolute top-[3px] left-[5px] text-[7px] opacity-0">
            1102345678
          </span>
        </span>
        <span className="absolute top-[33px] left-[12px] text-[7px] font-medium">은행</span>
        {BANKS.map((name, index) => (
          <span
            key={name}
            style={{ left: 12 + index * 52 }}
            className="absolute top-[42px] grid h-[15px] w-[48px] place-items-center overflow-hidden rounded-[3px] border border-slate-300 text-[6.5px]"
          >
            {name}
            {index === 1 ? (
              <span className="thumb-anim thumb-recipient-bank absolute inset-0 grid place-items-center bg-blue-50 font-medium text-blue-700 opacity-0">
                누리은행
              </span>
            ) : null}
          </span>
        ))}
        <span className="thumb-anim thumb-recipient-holder absolute top-[63px] left-[12px] h-[16px] w-[152px] rounded-[3px] bg-slate-100 px-[6px] py-[3px] text-[7px] font-medium opacity-0">
          받는 분 김하늘
        </span>
        <span className="absolute top-[85px] left-[12px] h-[16px] w-[152px] overflow-hidden rounded-[4px] bg-slate-200 text-[7.5px] text-slate-400">
          <span className="absolute inset-0 grid place-items-center">다음</span>
          <span className="thumb-anim thumb-recipient-next absolute inset-0 grid place-items-center bg-blue-600 font-medium text-white opacity-0">
            다음
          </span>
        </span>
        <ThumbCursor motion="thumb-recipient-cursor" />
      </div>
    </ThumbStage>
  );
}
