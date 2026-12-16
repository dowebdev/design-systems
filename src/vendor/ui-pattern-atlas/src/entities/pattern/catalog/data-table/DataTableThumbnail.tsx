import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ROWS = [
  ["강남점", "412건", "1,824만원"],
  ["부산국제여객터미널점", "298건", "1,287만원"],
  ["대전점", "184건", "792만원"],
  ["홍대점", "365건", "1,510만원"],
  ["송도점", "238건", "1,648만원"],
  ["광주점", "452건", "1,326만원"],
  ["수원점", "327건", "1,912만원"],
  ["대구점", "216건", "918만원"],
  ["인천점", "271건", "1,154만원"],
  ["성수점", "385건", "1,706만원"],
] as const;
const BY_NAME = ROWS.toSorted(([a], [b]) => (a < b ? 1 : -1));

function Screen({
  sorted = false,
  moved = false,
  dragging = false,
}: {
  readonly sorted?: boolean;
  readonly moved?: boolean;
  readonly dragging?: boolean;
}) {
  const columns = moved ? [1, 0, 2] : [0, 1, 2];
  const grid = {
    gridTemplateColumns: moved ? "46px 64px 46px" : "var(--thumb-branch-width, 64px) 46px 46px",
  };
  return (
    <div className="absolute top-[18px] left-[8px] w-max overflow-hidden rounded-md border border-slate-200 text-[6.5px] tabular-nums">
      <div style={grid} className="grid h-[16px] items-stretch bg-slate-100">
        {columns.map((key) => (
          <span
            key={key}
            className={`flex items-center justify-between border-r border-slate-300 px-[3px] ${dragging && key === 0 ? "bg-indigo-100" : ""}`}
          >
            <span className="text-slate-400">⠿</span>
            <b>{["지점", "주문 수", "매출"][key]}</b>
            <span className={sorted && key === 0 ? "text-indigo-700" : "text-slate-400"}>
              {sorted && key === 0 ? "⌄" : "↕"}
            </span>
          </span>
        ))}
      </div>
      <div className="h-[64px] overflow-hidden">
        <div className={moved ? "thumb-anim thumb-table-scroll-rows" : ""}>
          {(sorted ? BY_NAME : ROWS).map((row) => (
            <div key={row[0]} style={grid} className="grid h-[16px] border-t border-slate-100">
              {columns.map((key) => (
                <span
                  key={key}
                  className={`truncate px-[3px] leading-[16px] ${key === 0 ? "text-left" : "text-right"} ${dragging && key === 0 ? "bg-indigo-50" : ""}`}
                >
                  {row[key]}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DataTableThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-anim thumb-table-initial absolute inset-0 opacity-0">
        <Screen />
      </div>
      <div className="thumb-anim thumb-table-sorted absolute inset-0 opacity-0">
        <Screen sorted />
      </div>
      <div className="thumb-anim thumb-table-drag absolute inset-0 opacity-0">
        <Screen sorted dragging />
        <div className="thumb-anim thumb-table-drop absolute top-[19px] left-[118px] h-[80px] w-[2px] bg-indigo-600" />
        <div className="thumb-anim thumb-table-lift absolute top-[2px] left-[8px] flex h-[16px] w-[64px] items-center justify-between rounded border border-indigo-400 bg-white px-[3px] text-[6.5px] font-semibold text-indigo-800 shadow">
          <span>⠿</span>지점<span>⌄</span>
        </div>
      </div>
      <div className="thumb-anim thumb-table-moved absolute inset-0">
        <Screen sorted moved />
      </div>
      <ThumbCursor motion="thumb-table-pointer" />
    </ThumbStage>
  );
}
