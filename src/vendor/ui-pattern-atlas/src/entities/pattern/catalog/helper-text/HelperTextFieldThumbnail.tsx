import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same field as HelperTextFieldDemo: the rule stays below while the password is typed. */
export function HelperTextFieldThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-helper-text contents">
        <div className="absolute top-[20px] left-[10px] h-[72px] w-[156px] rounded-[8px] border border-slate-200">
          <p className="absolute top-[9px] left-[10px] text-[8.5px] font-medium">새 비밀번호</p>
          <span className="absolute top-[25px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-slate-300" />
          <span className="thumb-anim thumb-xhp-focus absolute top-[25px] left-[10px] h-[20px] w-[134px] rounded-[5px] border border-blue-600 ring-2 ring-blue-600/20" />
          {[
            ["thumb-xhp-a opacity-0", "•••"],
            ["thumb-xhp-b opacity-0", "••••••"],
            ["thumb-xhp-c", "•••••••••"],
          ].map(([motion, dots]) => (
            <span
              key={motion}
              className={`thumb-anim ${motion} absolute top-[25px] left-[16px] text-[10px] leading-[20px] tracking-[1px]`}
            >
              {dots}
            </span>
          ))}
          <p className="absolute top-[50px] left-[10px] text-[7.5px] whitespace-nowrap text-slate-600">
            8자 이상, 숫자를 하나 이상 넣어 주세요
          </p>
        </div>
        <ThumbCursor motion="thumb-xhp-cursor" />
      </div>
    </ThumbStage>
  );
}
