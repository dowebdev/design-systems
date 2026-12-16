import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const FACES = ["😀", "😂", "😍", "🥲", "😮", "😴"] as const;
const WEATHER = ["☀️", "⛅", "🌧️", "⛄", "🌈", "⚡"] as const;

function Grid({ emojis, motion }: { readonly emojis: readonly string[]; readonly motion: string }) {
  return (
    <span className={`thumb-anim ${motion} absolute top-[44px] left-[6px] flex gap-[2px]`}>
      {emojis.map((emoji) => (
        <span key={emoji} className="grid size-[15px] place-items-center text-[10px]">
          {emoji}
        </span>
      ))}
    </span>
  );
}

/** Same comment as EmojiPickerDemo: open the picker, switch to 날씨, pick ☀️ and it joins the text. */
export function EmojiPickerThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-emoji-picker contents">
        <span className="absolute top-[8px] left-[10px] h-[18px] w-[130px] rounded-[4px] border border-slate-300" />
        <span className="absolute top-[12px] left-[16px] text-[7.5px] whitespace-nowrap">
          좋은 아침이에요
          <span className="thumb-anim thumb-emoji-added opacity-0"> ☀️</span>
        </span>
        <span className="absolute top-[8px] left-[144px] grid size-[18px] place-items-center rounded-[4px] border border-slate-300 text-[10px]">
          😊
        </span>
        <span className="thumb-anim thumb-emoji-panel absolute top-[32px] left-[56px] h-[72px] w-[108px] rounded-[6px] border border-slate-200 bg-white opacity-0 shadow-md">
          <span className="absolute top-[5px] left-[6px] h-[13px] w-[96px] rounded-[3px] border border-slate-300 pl-[4px] text-[6px] leading-[11px] text-slate-400">
            이모지 검색
          </span>
          <span className="absolute top-[24px] left-[6px] flex gap-[3px] text-[6.5px] text-slate-600">
            <span className="thumb-anim thumb-emoji-tab-face rounded-[2px] bg-slate-100 px-[3px] font-semibold text-slate-900">
              표정
            </span>
            <span className="px-[3px]">동물</span>
            <span className="thumb-anim thumb-emoji-tab-weather rounded-[2px] px-[3px]">날씨</span>
          </span>
          <Grid emojis={FACES} motion="thumb-emoji-faces" />
          <Grid emojis={WEATHER} motion="thumb-emoji-weather" />
        </span>
        <ThumbCursor motion="thumb-emoji-cursor" />
      </div>
    </ThumbStage>
  );
}
