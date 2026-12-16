import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const MESSAGES = [
  { text: "회의 2시로 옮겨요", top: 14 },
  { text: "자료는 드라이브에 올렸어요", top: 34 },
] as const;
const MEMBERS = ["김하늘", "박서준", "이도윤"] as const;

/** Same group chat as UnreadCountDemo: each person who comes in takes the count down, 3 → 2 → 1 → gone. */
export function UnreadCountThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-unread-count contents">
        {MESSAGES.map((message) => (
          <span
            key={message.text}
            style={{ top: message.top }}
            className="absolute right-[12px] flex items-end gap-[3px]"
          >
            <span className="flex flex-col items-end text-[5.5px] leading-[7px]">
              <span className="relative font-semibold text-amber-600">
                {[3, 2, 1].map((count) => (
                  <span
                    key={count}
                    className={`thumb-anim thumb-unread-c${count} ${count === 3 ? "" : "absolute top-0 right-0 opacity-0"}`}
                  >
                    {count}
                  </span>
                ))}
              </span>
              <span className="whitespace-nowrap text-slate-400">오후 1:10</span>
            </span>
            <span className="rounded-[7px] bg-blue-600 px-[5px] py-[2px] text-[7px] whitespace-nowrap text-white">
              {message.text}
            </span>
          </span>
        ))}
        <span className="absolute top-[66px] left-[12px] text-[6px] text-slate-500">
          대화방에 들어온 사람
        </span>
        {MEMBERS.map((member, index) => (
          <span
            key={member}
            style={{ left: 12 + index * 38 }}
            className="absolute top-[78px] grid h-[15px] w-[34px] place-items-center overflow-hidden rounded-full border border-slate-300 text-[7px]"
          >
            {member}
            <span
              className={`thumb-anim thumb-unread-in${index} absolute inset-0 grid place-items-center bg-slate-900 text-white opacity-0`}
            >
              {member}
            </span>
          </span>
        ))}
        <ThumbCursor motion="thumb-unread-cursor" />
      </div>
    </ThumbStage>
  );
}
