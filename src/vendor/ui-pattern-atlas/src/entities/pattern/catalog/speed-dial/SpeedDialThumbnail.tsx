import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ACTIONS = [
  { label: "글쓰기", icon: "✎", top: 18 },
  { label: "사진 올리기", icon: "▣", top: 38 },
  { label: "일정 만들기", icon: "▦", top: 58 },
] as const;

/** Same screen as SpeedDialDemo: + fans out three actions, × folds them back. */
export function SpeedDialThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-speed-dial contents">
        <span className="absolute inset-0 bg-slate-50" />
        <span className="thumb-anim thumb-speeddial-actions absolute top-0 right-[14px] h-full w-[100px] opacity-0">
          {ACTIONS.map((action) => (
            <span
              key={action.label}
              className="absolute right-[3px] flex items-center gap-[4px]"
              style={{ top: action.top }}
            >
              <span className="rounded-[3px] bg-slate-900 px-[3px] py-[1px] text-[6.5px] whitespace-nowrap text-white">
                {action.label}
              </span>
              <span className="grid size-[16px] place-items-center rounded-full border border-slate-200 bg-white text-[8px] text-slate-700">
                {action.icon}
              </span>
            </span>
          ))}
        </span>
        <span className="absolute right-[14px] bottom-[10px] grid size-[22px] place-items-center rounded-full bg-blue-600 text-white">
          <span className="thumb-anim thumb-speeddial-plus text-[16px] leading-none">+</span>
        </span>
        <ThumbCursor motion="thumb-speeddial-cursor" />
      </div>
    </ThumbStage>
  );
}
