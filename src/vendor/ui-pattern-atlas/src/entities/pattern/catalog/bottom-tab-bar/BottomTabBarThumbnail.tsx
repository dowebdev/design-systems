import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const TABS = [
  { label: "홈", path: "M4 11 12 4l8 7v9h-5v-6H9v6H4Z" },
  { label: "검색", path: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4" },
  { label: "알림", path: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4Zm4 3a2 2 0 0 0 4 0", badge: 3 },
  { label: "내 정보", path: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" },
] as const;

const TAB_WIDTH = 20;
// Keeps the outer labels clear of the phone's rounded corners.
const TAB_INSET = 2;

function Tab({
  tab,
  index,
  className = "",
}: {
  readonly tab: (typeof TABS)[number];
  readonly index: number;
  readonly className?: string;
}) {
  return (
    <span
      className={`absolute top-[3px] flex flex-col items-center gap-[1.5px] bg-white text-[5.5px] leading-none ${className}`}
      style={{ left: TAB_INSET + index * TAB_WIDTH, width: TAB_WIDTH }}
    >
      <span className="relative size-[9px]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-full"
        >
          <path d={tab.path} />
        </svg>
        {"badge" in tab ? (
          <span className="absolute -top-[2px] -right-[4px] grid h-[6px] min-w-[6px] place-items-center rounded-full bg-rose-600 px-[1px] text-[5px] font-semibold text-white">
            {tab.badge}
          </span>
        ) : null}
      </span>
      {tab.label}
    </span>
  );
}

/** Same tabs as BottomTabBarDemo: 홈 → tap 알림 (3) → the screen and the highlight move. */
export function BottomTabBarThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-bottom-tab-bar contents">
        {/* The phone keeps BottomTabBarDemo's proportions (w-60 × h-72). */}
        <div className="absolute top-[3px] left-[44px] h-[106px] w-[88px] overflow-hidden rounded-[12px] border-2 border-slate-900 bg-slate-50">
          <p className="thumb-anim thumb-bt-home absolute top-[8px] left-[8px] text-[9px] font-semibold opacity-0">
            홈
          </p>
          <p className="thumb-anim thumb-bt-alerts absolute top-[8px] left-[8px] text-[9px] font-semibold">
            알림
          </p>
          <div className="absolute inset-x-0 bottom-0 h-[24px] border-t border-slate-200 bg-white">
            {TABS.map((tab, index) => (
              <Tab key={tab.label} tab={tab} index={index} className="text-slate-500" />
            ))}
            <Tab
              tab={TABS[0]}
              index={0}
              className="thumb-anim thumb-bt-home font-semibold text-blue-600 opacity-0"
            />
            <Tab
              tab={TABS[2]}
              index={2}
              className="thumb-anim thumb-bt-alerts font-semibold text-blue-600"
            />
          </div>
        </div>
        <ThumbCursor motion="thumb-bt-cursor" />
      </div>
    </ThumbStage>
  );
}
