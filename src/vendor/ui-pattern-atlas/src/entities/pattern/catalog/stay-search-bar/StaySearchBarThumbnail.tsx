import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const SEGMENTS = [
  {
    key: "place",
    label: "여행지",
    placeholder: "어디로 갈까요",
    value: "성수",
    left: 10,
    width: 48,
  },
  {
    key: "dates",
    label: "날짜",
    placeholder: "날짜 추가",
    value: "12월 20일–22일",
    left: 58,
    width: 54,
  },
  { key: "guests", label: "인원", placeholder: "인원 추가", value: "2명", left: 112, width: 34 },
] as const;

const PANELS = [
  { key: "place", options: ["성수", "망원", "북촌"] },
  { key: "dates", options: ["12월 20일–22일", "12월 27일–29일"] },
  { key: "guests", options: ["1명", "2명", "3명", "4명"] },
] as const;

/** Same bar as StaySearchBarDemo: each choice moves on to the next segment, then 검색. */
export function StaySearchBarThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-stay-search-bar contents">
        <span className="absolute top-[8px] left-[8px] h-[26px] w-[162px] rounded-full border border-slate-300 bg-slate-100" />
        {SEGMENTS.map((segment) => (
          <span
            key={segment.key}
            className="absolute top-[10px] h-[22px] px-[5px] py-[3px]"
            style={{ left: segment.left, width: segment.width }}
          >
            <span
              className={`thumb-anim thumb-stay-on-${segment.key} absolute inset-0 rounded-full bg-white opacity-0 shadow-sm`}
            />
            <span className="relative block text-[5.5px] font-semibold">{segment.label}</span>
            <span className="relative block text-[6px] whitespace-nowrap">
              <span className={`thumb-anim thumb-stay-ph-${segment.key} text-slate-500`}>
                {segment.placeholder}
              </span>
              <span
                className={`thumb-anim thumb-stay-val-${segment.key} absolute top-0 left-0 opacity-0`}
              >
                {segment.value}
              </span>
            </span>
          </span>
        ))}
        <span className="absolute top-[11px] left-[147px] grid h-[20px] w-[21px] place-items-center rounded-full bg-rose-600 text-[6px] font-medium text-white">
          검색
        </span>
        {PANELS.map((panel) => (
          <span
            key={panel.key}
            className={`thumb-anim thumb-stay-panel-${panel.key} absolute top-[40px] left-[8px] flex w-[162px] flex-wrap gap-[4px] rounded-[8px] border border-slate-200 bg-white p-[6px] opacity-0 shadow-sm`}
          >
            {panel.options.map((option) => (
              <span
                key={option}
                className="rounded-full border border-slate-300 px-[6px] py-[2px] text-[6.5px] whitespace-nowrap"
              >
                {option}
              </span>
            ))}
          </span>
        ))}
        <span className="thumb-anim thumb-stay-found absolute top-[44px] left-[14px] text-[7px] text-slate-700 opacity-0">
          숙소 12곳을 찾았어요
        </span>
        <ThumbCursor motion="thumb-stay-search-cursor" />
      </div>
    </ThumbStage>
  );
}
