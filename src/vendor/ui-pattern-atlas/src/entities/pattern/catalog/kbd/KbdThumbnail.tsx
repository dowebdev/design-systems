import { ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Key({ label, left }: { readonly label: string; readonly left: number }) {
  return (
    <span
      className="thumb-anim thumb-kbd-key absolute top-[16px] grid h-[16px] min-w-[16px] place-items-center rounded-[3px] border border-b-2 border-slate-300 bg-white px-[3px] text-[7.5px] font-medium text-slate-700"
      style={{ left }}
    >
      {label}
    </span>
  );
}

/** Same note as KbdDemo: pressing ⌘ B makes the note bold, pressing it again undoes it. */
export function KbdThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-kbd contents">
        <span className="thumb-anim thumb-kbd-button absolute top-[15px] left-[22px] grid h-[18px] w-[34px] place-items-center rounded-[4px] border border-slate-300 text-[7.5px] font-bold">
          굵게
        </span>
        <Key label="⌘" left={64} />
        <Key label="B" left={84} />
        <span className="absolute top-[44px] left-[22px] h-[46px] w-[132px] rounded-[6px] border border-slate-300" />
        <span className="absolute top-[52px] left-[30px] text-[8px] whitespace-nowrap">
          회의는 오후 3시에 시작해요
        </span>
        <span className="thumb-anim thumb-kbd-bold absolute top-[52px] left-[30px] bg-white text-[8px] font-bold whitespace-nowrap opacity-0">
          회의는 오후 3시에 시작해요
        </span>
      </div>
    </ThumbStage>
  );
}
