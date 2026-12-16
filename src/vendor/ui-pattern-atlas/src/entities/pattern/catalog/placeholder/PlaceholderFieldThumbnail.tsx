import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same field as PlaceholderFieldDemo: the example goes away once the number is typed. */
export function PlaceholderFieldThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-placeholder contents">
        <div className="absolute top-[24px] left-[10px] h-[62px] w-[156px] rounded-[8px] border border-slate-200">
          <p className="absolute top-[10px] left-[10px] text-[8.5px] font-medium">휴대폰 번호</p>
          <span className="absolute top-[28px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-slate-300" />
          <span className="thumb-anim thumb-yph-focus absolute top-[28px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-blue-600 opacity-0 ring-2 ring-blue-600/20" />
          <span className="thumb-anim thumb-yph-example absolute top-[28px] left-[16px] text-[8.5px] leading-[20px] text-slate-500">
            예: 010-1234-5678
          </span>
          <span className="thumb-anim thumb-yph-a absolute top-[28px] left-[16px] text-[8.5px] leading-[20px] opacity-0">
            010-12
          </span>
          <span className="thumb-anim thumb-yph-b absolute top-[28px] left-[16px] text-[8.5px] leading-[20px] opacity-0">
            010-1234-5678
          </span>
        </div>
        <ThumbCursor motion="thumb-yph-cursor" />
      </div>
    </ThumbStage>
  );
}
