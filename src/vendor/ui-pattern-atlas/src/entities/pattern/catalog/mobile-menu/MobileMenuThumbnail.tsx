import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const LINKS = ["홈", "제품", "가격", "블로그"] as const;

/** Same flow as MobileMenuDemo: open the menu → choose 가격 → it closes on 가격 페이지. */
export function MobileMenuThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-mobile-menu contents">
        {/* The phone keeps MobileMenuDemo's proportions (w-60 × h-72). */}
        <div className="absolute top-[3px] left-[44px] h-[106px] w-[88px] rounded-[12px] border-2 border-slate-900 bg-white">
          <span className="absolute inset-x-0 top-[22px] h-px bg-slate-200" />
          <p className="absolute top-[6px] left-[8px] text-[9px] font-bold">모아</p>
          <span className="thumb-anim thumb-mm-closed absolute top-[8px] left-[67px] flex w-[11px] flex-col gap-[2.5px]">
            <span className="h-[1.2px] bg-slate-700" />
            <span className="h-[1.2px] bg-slate-700" />
            <span className="h-[1.2px] bg-slate-700" />
          </span>
          <span className="thumb-anim thumb-mm-open absolute top-[5px] left-[68px] text-[10px] leading-[12px] text-slate-700 opacity-0">
            ×
          </span>
          <p className="thumb-anim thumb-mm-home absolute top-[30px] left-[8px] text-[7px] text-slate-600 opacity-0">
            홈 페이지
          </p>
          <p className="thumb-anim thumb-mm-price absolute top-[30px] left-[8px] text-[7px] text-slate-600">
            가격 페이지
          </p>
          <ul className="thumb-anim thumb-mm-open absolute top-[26px] right-[5px] w-[58px] rounded-[5px] border border-slate-200 bg-white py-[1px] text-[7px] shadow-md opacity-0">
            {LINKS.map((link) => (
              <li
                key={link}
                className={`h-[14px] px-[6px] leading-[14px] ${link === "홈" ? "font-semibold" : "text-slate-600"}`}
              >
                {link}
              </li>
            ))}
          </ul>
        </div>
        <ThumbCursor motion="thumb-mm-cursor" />
      </div>
    </ThumbStage>
  );
}
