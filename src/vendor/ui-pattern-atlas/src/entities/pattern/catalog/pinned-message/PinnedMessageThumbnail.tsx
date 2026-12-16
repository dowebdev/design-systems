import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const MESSAGES = [
  { author: "이도윤", text: "토요일 10시 망원 한강공원 집합이에요", top: 28 },
  { author: "박서준", text: "돗자리는 제가 챙길게요", top: 54 },
  { author: "김하늘", text: "간식 사 갈게요", top: 80 },
] as const;

/** Same chat as PinnedMessageDemo: 고정 puts 이도윤's message on top as 공지, and pressing it finds the original. */
export function PinnedMessageThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-pinned-message contents">
        <span className="thumb-anim thumb-pinned-banner absolute top-[5px] left-[8px] flex h-[18px] w-[160px] items-center gap-[4px] rounded-[4px] border border-slate-200 bg-white px-[5px] opacity-0 shadow-sm">
          <svg viewBox="0 0 20 20" className="size-[8px] shrink-0 text-amber-600">
            <path
              d="M7 2.5h6l-1 5 3 3H5l3-3zM10 10.5v7"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <span className="shrink-0 text-[6px] font-semibold text-amber-700">공지</span>
          <span className="truncate text-[6.5px]">토요일 10시 망원 한강공원 집합이에요</span>
          <span className="ml-auto text-[6.5px] text-slate-500">✕</span>
        </span>
        {MESSAGES.map((message, index) => (
          <span key={message.author} style={{ top: message.top }} className="absolute left-[10px]">
            <span className="block text-[6px] font-medium text-slate-600">{message.author}</span>
            <span className="mt-[2px] flex items-center gap-[5px]">
              <span
                className={`rounded-[7px] bg-slate-100 px-[5px] py-[2px] text-[7px] whitespace-nowrap ${index === 0 ? "thumb-anim thumb-pinned-origin" : ""}`}
              >
                {message.text}
              </span>
              <span
                className={`text-[6px] text-slate-500 ${index === 0 ? "thumb-anim thumb-pinned-pin" : ""}`}
              >
                고정
              </span>
            </span>
          </span>
        ))}
        <ThumbCursor motion="thumb-pinned-cursor" />
      </div>
    </ThumbStage>
  );
}
