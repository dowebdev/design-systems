import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same chat as TypingIndicatorDemo: send 6시 어때요?, the dots appear, then 김하늘's answer replaces them. */
export function TypingIndicatorThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-typing-indicator contents">
        <span className="thumb-anim thumb-typing-sent absolute top-[12px] right-[12px] rounded-[7px] bg-blue-600 px-[5px] py-[2px] text-[7px] text-white opacity-0">
          6시 어때요?
        </span>
        <span className="thumb-anim thumb-typing-reply absolute top-[28px] left-[12px] rounded-[7px] bg-slate-100 px-[5px] py-[2px] text-[7px] opacity-0">
          좋아요, 거기서 봬요
        </span>
        <span className="thumb-anim thumb-typing-dots absolute top-[28px] left-[12px] flex items-center gap-[4px] opacity-0">
          <span className="flex gap-[2px] rounded-[7px] bg-slate-100 px-[5px] py-[4px]">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className={`thumb-anim thumb-typing-dot${index} size-[3px] rounded-full bg-slate-400`}
              />
            ))}
          </span>
          <span className="text-[6px] whitespace-nowrap text-slate-500">김하늘 님이 입력 중</span>
        </span>
        <span className="absolute top-[90px] left-[10px] h-[15px] w-[122px] rounded-full border border-slate-300">
          <span className="thumb-anim thumb-typing-draft absolute top-[3px] left-[6px] text-[7px]">
            6시 어때요?
          </span>
        </span>
        <span className="absolute top-[90px] left-[136px] grid h-[15px] w-[30px] place-items-center rounded-full bg-blue-600 text-[6.5px] font-medium text-white">
          보내기
        </span>
        <ThumbCursor motion="thumb-typing-cursor" />
      </div>
    </ThumbStage>
  );
}
