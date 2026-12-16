import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const box = "absolute left-[20px] h-[14px] w-[136px] rounded-[4px] border";

/** Same form as MarkedFieldDemo: 다음 with no name, then 김하늘, then 다음. */
export function MarkedFieldThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-required-mark contents">
        <p className="absolute top-[4px] left-[20px] text-[7.5px] font-medium">
          받는 분 <span className="font-normal text-rose-700">(필수)</span>
        </p>
        <span className={`${box} top-[16px] border-slate-300`} />
        <span
          className={`thumb-anim thumb-xrq-error ${box} top-[16px] border-rose-500 opacity-0`}
        />
        <p className="thumb-anim thumb-xrq-empty absolute top-[16px] left-[25px] text-[7.5px] leading-[14px] text-slate-500 opacity-0">
          예: 김하늘
        </p>
        <p className="thumb-anim thumb-xrq-name absolute top-[16px] left-[25px] text-[7.5px] leading-[14px]">
          김하늘
        </p>
        <p className="thumb-anim thumb-xrq-error absolute top-[32px] left-[20px] text-[7px] text-rose-700 opacity-0">
          받는 분을 입력해 주세요
        </p>
        <p className="absolute top-[44px] left-[20px] text-[7.5px] font-medium">
          배송 메모 <span className="font-normal text-slate-500">(선택)</span>
        </p>
        <span className={`${box} top-[56px] border-slate-300`} />
        <span className="absolute top-[76px] left-[20px] w-[136px] rounded-[4px] bg-blue-600 text-center text-[8px] leading-[16px] font-semibold text-white">
          다음
        </span>
        <p className="thumb-anim thumb-xrq-done absolute top-[96px] left-[20px] text-[7px] text-slate-600">
          다음 단계로 넘어갔어요
        </p>
        <ThumbCursor motion="thumb-xrq-cursor" />
      </div>
    </ThumbStage>
  );
}
