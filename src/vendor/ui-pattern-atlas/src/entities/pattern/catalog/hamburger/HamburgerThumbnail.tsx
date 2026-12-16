import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same app as HamburgerDemo: ☰ opens the menu → 주문 내역. */
export function HamburgerThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-hamburger contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 text-[10px]">
          <p className="flex h-[31px] items-center border-b border-slate-100 gap-[6px] px-[7px]">
            <svg
              viewBox="0 0 24 24"
              strokeLinecap="round"
              className="size-[23px] stroke-slate-800 stroke-2"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <b className="grid text-[12px]">
              <span
                className="thumb-anim thumb-ham-t0 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                홈
              </span>
              <span className="thumb-anim thumb-ham-t1 col-start-1 row-start-1">주문 내역</span>
            </b>
          </p>
          <p className="px-[9px] py-[7px] text-slate-600">동네가게 오늘의 추천</p>
          <div
            className="thumb-anim thumb-ham-drawer absolute inset-0 bg-slate-900/30"
            style={{ opacity: 0 }}
          >
            <div className="h-full w-[96px] bg-white p-[5px] shadow-xl">
              {["홈", "주문 내역", "찜 목록", "설정"].map((item) => (
                <p key={item} className="rounded px-[6px] py-[4px] text-[10px]">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-ham-cursor" />
      </div>
    </ThumbStage>
  );
}
