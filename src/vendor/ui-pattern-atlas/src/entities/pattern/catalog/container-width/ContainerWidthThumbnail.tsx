import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const NOTE = { tight: "본문 폭 140px", fit: "본문 폭 300px", wide: "본문 폭 448px" };
const SIZES = { tight: 58, fit: 106, wide: 160 };

/** Same paragraph as ContainerWidthDemo: the column narrows, then fills the width. */
export function ContainerWidthThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-container-width" note={NOTE}>
      {(size) => (
        <div className="grid size-full place-items-center bg-blue-200">
          <div className="h-full bg-white px-[4px] py-[3px]" style={{ width: SIZES[size] }}>
            <p className="text-[6px] leading-[8px]">
              서울숲은 계절마다 다른 길을 걷는 공원입니다. 봄에는 벚꽃길이, 가을에는 은행나무길이
              인기가 많습니다. 주말에는 나무 그늘에서 작은 장터가 열립니다.
            </p>
          </div>
        </div>
      )}
    </SpacingThumb>
  );
}
