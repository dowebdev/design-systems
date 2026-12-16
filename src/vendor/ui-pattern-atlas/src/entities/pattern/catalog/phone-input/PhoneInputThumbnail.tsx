import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same field as PhoneInputDemo: typing 010… groups the number, and the stored value turns into +82. */
export function PhoneInputThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-phone-input contents">
        <span className="absolute top-[24px] left-[14px] text-[7px] font-medium">휴대폰 번호</span>
        <span className="absolute top-[35px] left-[14px] h-[20px] w-[148px] overflow-hidden rounded-[4px] border border-slate-300">
          <span className="absolute top-0 left-0 flex h-full items-center border-r border-slate-200 bg-slate-50 px-[5px] text-[7px] whitespace-nowrap text-slate-700">
            한국 +82 ▾
          </span>
        </span>
        <span className="thumb-anim thumb-phone-typed absolute top-[40px] left-[62px] text-[7.5px] whitespace-nowrap opacity-0">
          010-1234-5678
        </span>
        <span className="absolute top-[64px] left-[14px] text-[6.5px] whitespace-nowrap text-slate-500">
          저장되는 값:
        </span>
        <span className="thumb-anim thumb-phone-empty absolute top-[64px] left-[52px] text-[6.5px] text-slate-500">
          -
        </span>
        <span className="thumb-anim thumb-phone-stored absolute top-[64px] left-[52px] text-[6.5px] whitespace-nowrap text-slate-500 opacity-0">
          +821012345678
        </span>
        <ThumbCursor motion="thumb-phone-cursor" />
      </div>
    </ThumbStage>
  );
}
