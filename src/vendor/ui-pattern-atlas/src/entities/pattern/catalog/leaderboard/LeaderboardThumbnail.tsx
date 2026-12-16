import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const BOARDS = [
  {
    motion: "thumb-rank-week",
    rows: [
      ["1위", "박서준", "68,200걸음"],
      ["2위", "김하늘", "61,950걸음"],
      ["3위", "이도윤", "58,400걸음"],
      ["12위", "정민호", "42,100걸음"],
    ],
  },
  {
    motion: "thumb-rank-month opacity-0",
    rows: [
      ["1위", "김하늘", "251,300걸음"],
      ["2위", "최유나", "240,800걸음"],
      ["3위", "박서준", "233,100걸음"],
      ["7위", "정민호", "198,600걸음"],
    ],
  },
] as const;

/** Same board as LeaderboardDemo: 이번 달 swaps the ranking, and your row stays at the bottom. */
export function LeaderboardThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-leaderboard contents">
        <span className="absolute top-[6px] left-[12px] flex h-[16px] w-[152px] rounded-[4px] bg-slate-100 p-[2px] text-[7px] text-slate-600">
          <span className="thumb-anim thumb-rank-pill absolute top-[2px] left-[2px] h-[12px] w-[74px] rounded-[3px] bg-white shadow-sm" />
          <span className="relative grid flex-1 place-items-center">이번 주</span>
          <span className="relative grid flex-1 place-items-center">이번 달</span>
        </span>
        {BOARDS.map((board) => (
          <span
            key={board.motion}
            className={`thumb-anim ${board.motion} absolute top-[28px] left-[12px] w-[152px] overflow-hidden rounded-[5px] border border-slate-200`}
          >
            {board.rows.map(([rank, name, score], index) => (
              <span
                key={rank}
                className={`flex h-[18px] items-center gap-[6px] px-[6px] text-[7px] ${index === 3 ? "border-t border-dashed border-slate-300 bg-blue-50" : index > 0 ? "border-t border-slate-100" : ""}`}
              >
                <span
                  className={`w-[16px] font-semibold ${index < 3 ? "text-amber-600" : "text-slate-500"}`}
                >
                  {rank}
                </span>
                <span className={`flex-1 ${index === 3 ? "font-semibold text-blue-700" : ""}`}>
                  {name}
                  {index === 3 ? (
                    <span className="ml-[2px] text-[6px] font-normal">(나)</span>
                  ) : null}
                </span>
                <span className="font-medium text-slate-700">{score}</span>
              </span>
            ))}
          </span>
        ))}
        <ThumbCursor motion="thumb-rank-cursor" />
      </div>
    </ThumbStage>
  );
}
