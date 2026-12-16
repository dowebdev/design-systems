import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const STAMPS = [
  ["left-[14px] top-[62px]", "from-sky-300 to-cyan-600"],
  ["left-[46px] top-[48px]", "from-amber-200 to-orange-500"],
  ["left-[78px] top-[36px]", "from-rose-300 to-pink-600"],
  ["left-[110px] top-[24px]", "from-lime-200 to-emerald-600"],
] as const;

/** Same area as ImageTrailDemo: the pointer crosses it and leaves pictures that fade out. */
export function ImageTrailThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-image-trail contents">
        <div className="absolute inset-[6px] rounded-[8px] bg-slate-100 text-center">
          <p className="mt-[30px] text-[15px] leading-[20px] font-bold">작업물 모음</p>
          <p className="text-[8px] text-slate-600">포인터를 움직여 보세요</p>
        </div>
        {STAMPS.map(([place, tone], index) => (
          <span
            key={tone}
            className={`thumb-anim thumb-xit-${index} absolute h-[34px] w-[27px] rounded-[4px] bg-linear-to-br shadow-md ${place} ${tone}`}
          />
        ))}
        <ThumbCursor motion="thumb-xit-cursor" />
      </div>
    </ThumbStage>
  );
}
