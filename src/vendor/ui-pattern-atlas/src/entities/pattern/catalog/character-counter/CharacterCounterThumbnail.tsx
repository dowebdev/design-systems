import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const box = "absolute top-[26px] left-[10px] h-[20px] w-[134px] rounded-[5px] border";
const typed = "absolute top-[26px] left-[16px] text-[8px] leading-[20px] whitespace-nowrap";
const count = "absolute top-[50px] right-[10px] text-[7.5px] tabular-nums";

/** Same review as CharacterCounterDemo: 7/12, then 15/12 asks to cut three characters. */
export function CharacterCounterThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-character-counter contents">
        <div className="absolute top-[18px] left-[10px] h-[74px] w-[156px] rounded-[8px] border border-slate-200">
          <p className="absolute top-[9px] left-[10px] text-[8.5px] font-medium">한 줄 후기</p>
          <span className={`${box} border-slate-300`} />
          <span className={`thumb-anim thumb-ycc-focus ${box} border-blue-600 opacity-0`} />
          <span className={`thumb-anim thumb-ycc-over ${box} border-rose-500`} />
          <span className={`thumb-anim thumb-ycc-empty ${typed} text-slate-500 opacity-0`}>
            예: 배송이 빠르고 포장도 좋아요
          </span>
          <span className={`thumb-anim thumb-ycc-some ${typed} opacity-0`}>배송이 빠르고</span>
          <span className={`thumb-anim thumb-ycc-over ${typed}`}>배송이 빠르고 포장도 좋아요</span>
          <span className={`thumb-anim thumb-ycc-empty ${count} text-slate-600 opacity-0`}>
            0/12
          </span>
          <span className={`thumb-anim thumb-ycc-some ${count} text-slate-600 opacity-0`}>
            7/12
          </span>
          <span className={`thumb-anim thumb-ycc-over ${count} font-semibold text-rose-700`}>
            15/12
          </span>
          <p className="thumb-anim thumb-ycc-over absolute top-[50px] left-[10px] text-[7.5px] text-rose-700">
            3자 줄여 주세요
          </p>
        </div>
        <ThumbCursor motion="thumb-ycc-cursor" />
      </div>
    </ThumbStage>
  );
}
