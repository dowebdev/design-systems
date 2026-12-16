import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same form as LabeledFieldDemo: pressing each label focuses the field, then ticks the box. */
export function LabeledFieldThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-label contents">
        <div className="absolute top-[14px] left-[10px] h-[84px] w-[156px] rounded-[8px] border border-slate-200">
          <p className="absolute top-[10px] left-[10px] text-[8.5px] font-medium">휴대폰 번호</p>
          <span className="absolute top-[26px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-slate-300" />
          <span className="thumb-anim thumb-ylb-focus absolute top-[26px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-blue-600 opacity-0 ring-2 ring-blue-600/20" />
          <span className="absolute top-[58px] left-[10px] size-[10px] rounded-[2px] border border-slate-400" />
          <span className="thumb-anim thumb-ylb-check absolute top-[58px] left-[10px] grid size-[10px] place-items-center rounded-[2px] bg-blue-600 text-[7px] leading-none text-white">
            ✓
          </span>
          <p className="absolute top-[57px] left-[25px] text-[8px] whitespace-nowrap">
            문자로 배송 알림 받기
          </p>
        </div>
        <ThumbCursor motion="thumb-ylb-cursor" />
      </div>
    </ThumbStage>
  );
}
