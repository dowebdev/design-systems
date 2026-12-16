import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const NOTE = { tight: "섹션 간격 4px", fit: "섹션 간격 32px", wide: "섹션 간격 64px" };
const SIZES = { tight: 1.5, fit: 9, wide: 18 };

/** Same lists as SectionSpacingDemo: the blue space between the two sections grows. */
export function SectionSpacingThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-section-spacing" note={NOTE}>
      {(size) => (
        <div className="w-[110px] text-[8px] leading-[10px]">
          <p className="font-semibold">오늘 할 일</p>
          <p className="text-slate-600">빨래 널기</p>
          <div className="bg-blue-200" style={{ height: SIZES[size] }} />
          <p className="font-semibold">내일 할 일</p>
          <p className="text-slate-600">장보기</p>
        </div>
      )}
    </SpacingThumb>
  );
}
