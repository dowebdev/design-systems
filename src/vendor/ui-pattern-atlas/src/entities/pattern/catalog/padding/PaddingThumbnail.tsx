import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const NOTE = { tight: "패딩 4px", fit: "패딩 16px", wide: "패딩 36px" };
const SIZES = { tight: 2, fit: 7, wide: 14 };

/** Same notice as PaddingDemo: the blue band between the edge and the text grows. */
export function PaddingThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-padding" note={NOTE}>
      {(size) => (
        <div className="rounded-[6px] bg-blue-200" style={{ padding: SIZES[size] }}>
          <div className="rounded-[2px] bg-white">
            <p className="text-[9px] font-semibold">도착 알림</p>
            <p className="text-[8px] text-slate-600">오늘 오후 3시에 도착해요</p>
          </div>
        </div>
      )}
    </SpacingThumb>
  );
}
