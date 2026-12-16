import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const NOTE = { tight: "자간 -0.12em", fit: "자간 -0.02em", wide: "자간 0.4em" };
const SIZES = { tight: -0.12, fit: -0.02, wide: 0.4 };

/** Same heading as LetterSpacingDemo: the letters move together, then apart. */
export function LetterSpacingThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-letter-spacing" note={NOTE}>
      {(size) => (
        <div className="text-center whitespace-nowrap">
          <p className="text-[18px] font-bold" style={{ letterSpacing: `${SIZES[size]}em` }}>
            주말 마켓
          </p>
          <p className="mt-[2px] text-[8.5px]" style={{ letterSpacing: `${SIZES[size]}em` }}>
            서울숲에서 만나요
          </p>
        </div>
      )}
    </SpacingThumb>
  );
}
