import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same storage as MeterDemo: 사진 올리기 fills it to 18GB and turns it red, 휴지통 비우기 frees it. */
export function MeterThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-meter contents">
        <span className="absolute top-[14px] left-[16px] text-[7.5px] font-medium whitespace-nowrap">
          저장 공간
        </span>
        <span className="thumb-anim thumb-meter-low absolute top-[15px] right-[16px] text-[6.5px] whitespace-nowrap text-slate-500">
          20GB 중 14GB 사용
        </span>
        <span className="thumb-anim thumb-meter-high absolute top-[15px] right-[16px] text-[6.5px] whitespace-nowrap text-slate-500 opacity-0">
          20GB 중 18GB 사용
        </span>
        <span className="absolute top-[28px] left-[16px] h-[6px] w-[144px] overflow-hidden rounded-full bg-slate-200">
          <span className="thumb-anim thumb-meter-fill block h-full w-[101px] rounded-full bg-blue-600" />
        </span>
        <span className="thumb-anim thumb-meter-high absolute top-[40px] left-[16px] text-[7px] whitespace-nowrap text-rose-700 opacity-0">
          공간이 거의 찼어요
        </span>
        <span className="absolute top-[62px] left-[16px] grid h-[17px] w-[50px] place-items-center rounded-[4px] border border-slate-300 text-[7px] whitespace-nowrap">
          사진 올리기
        </span>
        <span className="absolute top-[62px] left-[72px] grid h-[17px] w-[58px] place-items-center rounded-[4px] border border-slate-300 text-[7px] whitespace-nowrap">
          휴지통 비우기
        </span>
        <ThumbCursor motion="thumb-meter-cursor" />
      </div>
    </ThumbStage>
  );
}
