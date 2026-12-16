import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same card as TiltCardDemo: it leans toward the pointer at each corner. */
export function TiltCardThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-tilt-card contents">
        <div className="absolute top-[14px] left-[23px] h-[82px] w-[130px] [perspective:300px]">
          <div className="thumb-anim thumb-xtc-card relative flex size-full flex-col justify-between overflow-hidden rounded-[9px] bg-linear-to-br from-sky-500 to-indigo-800 p-[10px] text-white shadow-xl">
            <p className="text-[8px]">아틀라스 멤버십</p>
            <div>
              <p className="text-[14px] leading-[18px] font-bold">프리미엄</p>
              <p className="text-[8px]">2027년 12월까지</p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-xtc-cursor" />
      </div>
    </ThumbStage>
  );
}
