import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const NOTE = { tight: "줄 간격 1.1", fit: "줄 간격 1.6", wide: "줄 간격 2.4" };
const SIZES = { tight: 1.1, fit: 1.6, wide: 2.4 };
const LINES = ["오래 걸은 날에는", "따뜻한 차 한 잔과", "조용한 음악이 좋아요"];

/** Same note as LineHeightDemo: the lines move apart. */
export function LineHeightThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-line-height" note={NOTE}>
      {(size) => (
        <p className="bg-blue-100 px-[6px] text-[9px]" style={{ lineHeight: SIZES[size] }}>
          {LINES.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      )}
    </SpacingThumb>
  );
}
