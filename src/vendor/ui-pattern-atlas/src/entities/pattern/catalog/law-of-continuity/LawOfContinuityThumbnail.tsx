import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

type Layout = "bent" | "straight";

const MAPS = {
  bent: {
    line2: "M 30 25 L 120 55 L 210 25",
    bundang: "M 30 85 L 120 55 L 210 85",
    stations: [
      { name: "역삼", x: 30, y: 25, labelX: 30, labelY: 14, anchor: "middle" },
      { name: "삼성", x: 210, y: 25, labelX: 210, labelY: 14, anchor: "middle" },
      { name: "선정릉", x: 30, y: 85, labelX: 30, labelY: 104, anchor: "middle" },
      { name: "한티", x: 210, y: 85, labelX: 210, labelY: 104, anchor: "middle" },
      { name: "선릉", x: 120, y: 55, labelX: 120, labelY: 76, anchor: "middle" },
    ],
  },
  straight: {
    line2: "M 20 55 L 220 55",
    bundang: "M 120 8 L 120 102",
    stations: [
      { name: "역삼", x: 40, y: 55, labelX: 40, labelY: 45, anchor: "middle" },
      { name: "삼성", x: 200, y: 55, labelX: 200, labelY: 45, anchor: "middle" },
      { name: "선정릉", x: 120, y: 18, labelX: 129, labelY: 21, anchor: "start" },
      { name: "한티", x: 120, y: 92, labelX: 129, labelY: 95, anchor: "start" },
      { name: "선릉", x: 120, y: 55, labelX: 129, labelY: 48, anchor: "start" },
    ],
  },
} as const;

function SubwayMap({
  layout,
  highlight,
}: {
  readonly layout: Layout;
  readonly highlight: boolean;
}) {
  const map = MAPS[layout];
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-[11px]">
        <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-slate-700">
          <b className="mr-1 text-blue-600">⌕</b>선릉역 주변 노선
        </span>
        <span
          className={`rounded px-2 py-0.5 text-[10px] font-semibold text-white ${
            highlight ? "bg-green-700" : "bg-blue-700"
          }`}
        >
          2호선 보기
        </span>
      </div>
      <svg viewBox="0 0 240 110" className="h-24 w-full rounded-md bg-stone-100" aria-hidden="true">
        <g aria-hidden="true">
          <rect x="6" y="6" width="53" height="31" rx="5" fill="#dbead8" />
          <path
            d="M-5 39 L245 75 M63 -10 L28 120 M166 -10 L143 120 M-5 93 L245 20"
            fill="none"
            stroke="white"
            strokeWidth="7"
          />
        </g>
        <path d={map.bundang} fill="none" stroke="#cbd5e1" strokeWidth="4" strokeLinejoin="round" />
        <path
          d={map.line2}
          fill="none"
          stroke={highlight ? "#16a34a" : "#cbd5e1"}
          strokeWidth={highlight ? 5 : 4}
          strokeLinejoin="round"
        />
        {map.stations.map((station) => (
          <g key={station.name}>
            <circle
              cx={station.x}
              cy={station.y}
              r="4"
              fill="white"
              stroke="#64748b"
              strokeWidth="2"
            />
            <text
              x={station.labelX}
              y={station.labelY}
              textAnchor={station.anchor}
              fontSize="11"
              fill="#334155"
            >
              {station.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Replays the 구글 지도 example in LawOfContinuityDemo: 역에서 꺾임 → 곧게 교차, then 2호선 보기. */
export function LawOfContinuityThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-cnt contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">구글 지도</span>
          <span>곧게 교차</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-cnt-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">역에서 꺾임</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-cnt-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">곧게 교차</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-cnt-off col-start-1 row-start-1">
                <SubwayMap layout="bent" highlight={false} />
              </div>
              <div
                className="thumb-anim thumb-sx-cnt-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <SubwayMap layout="straight" highlight={false} />
              </div>
              <div
                className="thumb-anim thumb-sx-cnt-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <SubwayMap layout="straight" highlight />
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-cnt-cursor" />
      </div>
    </ThumbStage>
  );
}
