import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same offer as ShinyTextDemo: 다시 보기, then a band of light crosses the heading. */
export function ShinyTextThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-shiny-text contents">
        <div className="absolute top-[8px] left-[10px] h-[66px] w-[156px] rounded-[10px] bg-indigo-50 pt-[13px] text-center">
          <p className="relative mx-auto h-[24px] w-[136px] overflow-hidden text-[17px] leading-[24px] font-bold text-indigo-700">
            연간 이용권 반값
            <span className="thumb-anim thumb-xsh-band absolute inset-y-0 left-0 w-[30px] bg-linear-to-r from-transparent via-white/80 to-transparent" />
          </p>
          <p className="mt-[2px] text-[8px] text-slate-600">12월 31일까지</p>
        </div>
        <span className="absolute top-[82px] left-[10px] rounded-[4px] border border-slate-200 px-[7px] py-[3px] text-[7.5px] text-slate-700">
          다시 보기
        </span>
        <ThumbCursor motion="thumb-xsh-cursor" />
      </div>
    </ThumbStage>
  );
}
