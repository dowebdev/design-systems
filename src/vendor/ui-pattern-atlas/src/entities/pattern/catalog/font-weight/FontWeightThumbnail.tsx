import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "모두 보통", fit: "제목만 굵게", wide: "모두 굵게" };
const NOTE = { tight: "제목 400, 본문 400", fit: "제목 700, 본문 400", wide: "제목 700, 본문 700" };
const WEIGHTS = { tight: [400, 400], fit: [700, 400], wide: [700, 700] } as const;

/** Same notice as FontWeightDemo: nothing bold, then everything bold. */
export function FontWeightThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-font-weight" labels={LABELS} note={NOTE}>
      {(size) => (
        <div className="grid w-[132px] gap-[4px] rounded-[6px] bg-white p-[9px] whitespace-nowrap">
          <p className="text-[10px]" style={{ fontWeight: WEIGHTS[size][0] }}>
            배송이 시작됐어요
          </p>
          <p className="text-[7px] text-slate-700" style={{ fontWeight: WEIGHTS[size][1] }}>
            머그컵 2개가 내일 오후에 도착합니다.
          </p>
        </div>
      )}
    </SpacingThumb>
  );
}
