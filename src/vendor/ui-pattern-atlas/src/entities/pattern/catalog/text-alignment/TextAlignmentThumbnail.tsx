import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "가운데", fit: "왼쪽", wide: "양쪽" };
const NOTE = { tight: "가운데 정렬", fit: "왼쪽 정렬", wide: "양쪽 맞춤" };
const ALIGN = { tight: "center", fit: "left", wide: "justify" } as const;

/** Same paragraph as TextAlignmentDemo: centred, then justified. */
export function TextAlignmentThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-text-alignment" labels={LABELS} note={NOTE}>
      {(size) => (
        <p
          className="w-[98px] rounded-[6px] bg-white p-[7px] text-[7px] leading-[12px] break-keep"
          style={{ textAlign: ALIGN[size] }}
        >
          서울숲은 계절마다 다른 길을 걷는 공원입니다. 주말에는 나무 그늘에서 작은 장터가 열립니다.
        </p>
      )}
    </SpacingThumb>
  );
}
