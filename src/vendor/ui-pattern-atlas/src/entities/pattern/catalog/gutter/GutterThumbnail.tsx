import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const NOTE = { tight: "거터 4px", fit: "거터 16px", wide: "거터 40px" };
const SIZES = { tight: 1.5, fit: 6, wide: 15 };
const PRODUCTS = ["머그컵", "접시", "그릇"];

/** Same three products as GutterDemo: the blue columns between them grow. */
export function GutterThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-gutter" note={NOTE}>
      {(size) => (
        <ul className="grid w-[126px] grid-cols-3 bg-blue-200" style={{ columnGap: SIZES[size] }}>
          {PRODUCTS.map((product) => (
            <li key={product} className="bg-white text-center">
              <span className="block h-[34px] bg-slate-200" />
              <span className="block py-[2px] text-[8px]">{product}</span>
            </li>
          ))}
        </ul>
      )}
    </SpacingThumb>
  );
}
