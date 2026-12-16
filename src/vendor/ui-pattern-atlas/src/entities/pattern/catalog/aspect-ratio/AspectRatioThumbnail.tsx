import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "세로 3:4", fit: "정사각 1:1", wide: "가로 16:9" };
const NOTE = {
  tight: "양옆이 많이 잘립니다",
  fit: "가운데가 남습니다",
  wide: "거의 잘리지 않습니다",
};
const RATIOS = { tight: "3 / 4", fit: "1", wide: "16 / 9" };

/** Same photo as AspectRatioDemo: cropped tall, then shown wide. */
export function AspectRatioThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-aspect-ratio" labels={LABELS} note={NOTE}>
      {(size) => (
        <div
          className="h-[60px] overflow-hidden rounded-[5px] bg-sky-100"
          style={{ aspectRatio: RATIOS[size] }}
        >
          <svg
            viewBox="0 0 320 180"
            preserveAspectRatio="xMidYMid slice"
            className="block size-full"
          >
            <rect width="320" height="180" className="fill-sky-100" />
            <circle cx="246" cy="48" r="22" className="fill-amber-300" />
            <path d="M0 130 80 60l70 60 60-44 110 60v44H0Z" className="fill-emerald-600" />
            <rect y="140" width="320" height="40" className="fill-sky-500" />
            <path d="M34 142h40l-8 14H42Z" className="fill-white" />
          </svg>
        </div>
      )}
    </SpacingThumb>
  );
}
