import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "약하게", fit: "알맞게", wide: "강하게" };
const NOTE = { tight: "대비 1.48:1", fit: "대비 7.58:1", wide: "대비 21:1" };
const COLORS = { tight: "#cbd5e1", fit: "#475569", wide: "#000000" };

/** Same booking notice as ColorContrastDemo: too faint, then pure black. */
export function ColorContrastThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-color-contrast" labels={LABELS} note={NOTE}>
      {(size) => (
        <div
          className="grid w-[132px] gap-[4px] rounded-[6px] bg-white p-[9px] whitespace-nowrap"
          style={{ color: COLORS[size] }}
        >
          <p className="text-[10px] font-semibold">예약이 확정됐어요</p>
          <p className="text-[8px]">12월 10일 오후 2시, 성수점</p>
        </div>
      )}
    </SpacingThumb>
  );
}
