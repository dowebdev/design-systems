import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "차이 작게", fit: "알맞게", wide: "차이 크게" };
const NOTE = { tight: "비율 1.1", fit: "비율 1.25", wide: "비율 1.6" };
const RATIOS = { tight: 1.1, fit: 1.25, wide: 1.6 };

/** Same three lines as TypeScaleDemo: the sizes move together, then apart. */
export function TypeScaleThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-type-scale" labels={LABELS} note={NOTE}>
      {(size) => (
        <div className="grid w-[120px] gap-[3px] whitespace-nowrap">
          <p className="font-bold" style={{ fontSize: 7 * RATIOS[size] ** 2, lineHeight: 1.3 }}>
            주말 마켓
          </p>
          <p className="font-semibold" style={{ fontSize: 7 * RATIOS[size], lineHeight: 1.3 }}>
            서울숲에서 만나요
          </p>
          <p className="text-[7px] leading-[1.5] text-slate-600">토요일 오전 10시에 문을 엽니다.</p>
        </div>
      )}
    </SpacingThumb>
  );
}
