import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

type Ridge = readonly (readonly [x: number, y: number])[];

// The ridge lines of the photo's paths below, so the dots and the photo show the same hills.
const BACK: Ridge = [
  [0, 110],
  [70, 64],
  [130, 98],
  [196, 46],
  [260, 92],
  [320, 68],
];
const MIDDLE: Ridge = [
  [0, 146],
  [84, 100],
  [154, 136],
  [226, 106],
  [320, 140],
];
const FRONT: Ridge = [
  [0, 168],
  [110, 138],
  [206, 160],
  [320, 140],
];

function ridgeAt(ridge: Ridge, x: number) {
  let [x1, y1] = [0, 0];
  for (const [x2, y2] of ridge) {
    if (x2 >= x) return x2 === x1 ? y2 : y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
    [x1, y1] = [x2, y2];
  }
  return y1;
}

// Dots are drawn one by one because a CSS filter would repaint on every frame of the loop.
const STEP = 4;
const DOTS = Array.from({ length: 19 * 38 }, (_, index) => {
  const x = (index % 38) * STEP + STEP / 2;
  const y = Math.floor(index / 38) * STEP + STEP / 2;
  const photoX = (x * 320) / 152;
  const photoY = (y * 180) / 76;
  const radius =
    photoY > ridgeAt(FRONT, photoX)
      ? 2.9
      : photoY > ridgeAt(MIDDLE, photoX)
        ? 1.75
        : photoY > ridgeAt(BACK, photoX)
          ? 1.25
          : 0;
  return { x, y, radius };
}).filter(({ radius }) => radius > 0);

/** Same hills as HalftoneDemo: 하프톤, then 원본 for comparison, then back. */
export function HalftoneThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-halftone contents">
        <div className="absolute top-[5px] left-[12px] grid h-[15px] w-[152px] grid-cols-2 gap-[2px] rounded-[4px] bg-slate-100 p-[1px] text-[7.5px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-xht-dots absolute inset-0 rounded-[3px] bg-white shadow-sm" />
            <span className="relative">하프톤</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-xht-photo absolute inset-0 rounded-[3px] bg-white shadow-sm"
              style={{ opacity: 0 }}
            />
            <span className="relative">원본</span>
          </span>
        </div>
        <div className="absolute top-[26px] left-[12px] h-[76px] w-[152px] overflow-hidden rounded-[8px] bg-white">
          <svg
            viewBox="0 0 152 76"
            className="thumb-anim thumb-xht-dots absolute inset-0 fill-black"
          >
            {DOTS.map((dot) => (
              <circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={dot.radius} />
            ))}
          </svg>
          <svg
            viewBox="0 0 320 180"
            preserveAspectRatio="none"
            className="thumb-anim thumb-xht-photo absolute inset-0 size-full"
            style={{ opacity: 0 }}
          >
            <rect width="320" height="180" className="fill-slate-100" />
            <circle cx="232" cy="56" r="26" className="fill-white" />
            <path d="M0 110 70 64l60 34 66-52 64 46 60-24v112H0Z" className="fill-slate-400" />
            <path d="M0 146 84 100l70 36 72-30 94 34v40H0Z" className="fill-slate-500" />
            <path d="M0 168 110 138l96 22 114-20v40H0Z" className="fill-slate-700" />
          </svg>
        </div>
        <ThumbCursor motion="thumb-xht-cursor" />
      </div>
    </ThumbStage>
  );
}
