import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "각지게", fit: "알맞게", wide: "둥글게" };
const NOTE = {
  tight: "바깥 0px, 안쪽 0px",
  fit: "바깥 16px, 안쪽 8px",
  wide: "바깥 40px, 안쪽 32px",
};
const RADII = { tight: [0, 0], fit: [6, 3], wide: [15, 12] } as const;

/** Same card as BorderRadiusDemo: square corners, then very round ones. */
export function BorderRadiusThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-border-radius" labels={LABELS} note={NOTE}>
      {(size) => (
        <div
          className="grid w-[84px] gap-[3px] border border-slate-200 bg-white p-[3px]"
          style={{ borderRadius: RADII[size][0] }}
        >
          <div
            className="h-[34px] bg-linear-to-br from-amber-200 to-orange-400"
            style={{ borderRadius: RADII[size][1] }}
          />
          <p
            className="bg-blue-600 text-center text-[7.5px] leading-[15px] font-semibold text-white"
            style={{ borderRadius: RADII[size][1] }}
          >
            예약하기
          </p>
        </div>
      )}
    </SpacingThumb>
  );
}
