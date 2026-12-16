import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const TIPS = [
  { title: "재료 손질", time: "1:10", still: "bg-emerald-600", motion: "thumb-seekprev-a" },
  { title: "볶기", time: "2:55", still: "bg-orange-600", motion: "thumb-seekprev-b" },
  { title: "담기", time: "4:18", still: "bg-sky-600", motion: "thumb-seekprev-c" },
] as const;
// Chapter starts 40s, 120s and 240s of 300s on the 144px track.
const MARKS = [19, 58, 115] as const;

/**
 * Same timeline as SeekPreviewDemo: moving over it previews 재료 손질, 볶기 and 담기, and a
 * click on 볶기 jumps there.
 */
export function SeekPreviewThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-seek-preview contents">
        <span className="absolute top-[6px] left-[16px] grid h-[60px] w-[144px] place-items-center rounded-[4px] bg-linear-to-br from-slate-700 to-slate-900 text-[7.5px] font-medium text-white">
          김치볶음밥 만들기
        </span>
        <span className="absolute top-[82px] left-[16px] h-[3px] w-[144px] overflow-hidden rounded-full bg-slate-300">
          <span
            style={{ transform: "scaleX(0)" }}
            className="thumb-anim thumb-seekprev-fill block h-full w-full origin-left bg-red-600"
          />
        </span>
        {MARKS.map((left) => (
          <span
            key={left}
            style={{ left: 16 + left }}
            className="absolute top-[82px] h-[3px] w-[1.5px] bg-white"
          />
        ))}
        <span className="absolute top-[89px] left-[16px] text-[6.5px] whitespace-nowrap text-slate-500">
          <span className="thumb-anim thumb-seekprev-start">0:00 · 도입</span>
          <span className="thumb-anim thumb-seekprev-jump absolute top-0 left-0 opacity-0">
            2:55 · 볶기
          </span>
        </span>
        <span className="absolute top-[89px] right-[16px] text-[6.5px] text-slate-500">5:00</span>
        <span className="thumb-anim thumb-seekprev-tip absolute top-[36px] left-0 h-[42px] w-[50px] rounded-[3px] bg-slate-900 p-[2px] text-center text-white opacity-0">
          {TIPS.map((tip) => (
            <span
              key={tip.title}
              className={`thumb-anim ${tip.motion} absolute inset-[2px] opacity-0`}
            >
              <span className={`block h-[22px] rounded-[2px] ${tip.still}`} />
              <span className="block text-[6.5px] leading-[9px] font-medium whitespace-nowrap">
                {tip.title}
              </span>
              <span className="block text-[6px] leading-[8px] text-slate-300">{tip.time}</span>
            </span>
          ))}
        </span>
        <ThumbCursor motion="thumb-seekprev-cursor" />
      </div>
    </ThumbStage>
  );
}
