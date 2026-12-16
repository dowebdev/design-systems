import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const NOTE = { tight: "마진 4px", fit: "마진 16px", wide: "마진 48px" };
const SIZES = { tight: 1.5, fit: 6, wide: 18 };

/** Same two cards as MarginDemo: the blue gap between them grows. */
export function MarginThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-margin" note={NOTE}>
      {(size) => (
        <div className="w-[104px] text-[8.5px]">
          <p className="rounded-[4px] border border-slate-200 bg-white px-[7px] py-[4px]">
            한강 산책
          </p>
          <div className="bg-blue-200" style={{ height: SIZES[size] }} />
          <p className="rounded-[4px] border border-slate-200 bg-white px-[7px] py-[4px]">
            서울숲 피크닉
          </p>
        </div>
      )}
    </SpacingThumb>
  );
}
