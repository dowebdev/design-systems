import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same list as HoverRevealDemo: pointing at 브랜딩, then 웹사이트, shows each picture. */
export function HoverRevealThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-hover-reveal contents">
        <ul className="absolute top-[7px] left-[12px] w-[152px] text-[14px] leading-[20px] font-bold">
          {[
            ["브랜딩", "one"],
            ["웹사이트", "two"],
            ["사진", "three"],
          ].map(([label, row]) => (
            <li key={label} className="border-b border-slate-200 py-[6px]">
              <span className={`thumb-anim thumb-xhr-row-${row}`}>{label}</span>
            </li>
          ))}
        </ul>
        <span className="thumb-anim thumb-xhr-first absolute top-[2px] left-[86px] h-[44px] w-[58px] rounded-[6px] bg-linear-to-br from-amber-200 to-rose-500 shadow-lg" />
        <span
          className="thumb-anim thumb-xhr-second absolute top-[35px] left-[100px] h-[44px] w-[58px] rounded-[6px] bg-linear-to-br from-sky-200 to-indigo-600 shadow-lg"
          style={{ opacity: 0 }}
        />
        <ThumbCursor motion="thumb-xhr-cursor" />
      </div>
    </ThumbStage>
  );
}
