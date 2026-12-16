import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/**
 * Same thread as MessageGroupingDemo: 김하늘's two bubbles share one name and one time, and
 * sending 그럼 1시에 봬요 joins 좋아요, so the time moves down to the new bubble.
 */
export function MessageGroupingThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-message-grouping contents">
        <span className="absolute top-[4px] left-[10px] flex w-[156px] items-center gap-[4px] text-[6px] text-slate-500">
          <span className="h-px flex-1 bg-slate-200" />
          12월 3일 수요일
          <span className="h-px flex-1 bg-slate-200" />
        </span>
        <span className="absolute top-[14px] left-[10px] text-[6px] font-medium text-slate-600">
          김하늘
        </span>
        <span className="absolute top-[22px] left-[10px] rounded-[7px] rounded-bl-[3px] bg-slate-100 px-[5px] py-[2px] text-[7px]">
          점심 어때요?
        </span>
        <span className="absolute top-[36px] left-[10px] flex items-end gap-[3px]">
          <span className="rounded-[7px] rounded-tl-[3px] bg-slate-100 px-[5px] py-[2px] text-[7px]">
            망원동도 괜찮아요
          </span>
          <span className="text-[5.5px] whitespace-nowrap text-slate-400">오후 12:01</span>
        </span>
        <span className="absolute top-[54px] right-[10px] flex items-end gap-[3px]">
          <span className="thumb-anim thumb-msggroup-oldtime text-[5.5px] whitespace-nowrap text-slate-400">
            오후 12:03
          </span>
          <span className="thumb-anim thumb-msggroup-mine rounded-[7px] bg-blue-600 px-[5px] py-[2px] text-[7px] text-white">
            좋아요
          </span>
        </span>
        <span className="thumb-anim thumb-msggroup-new absolute top-[68px] right-[10px] flex items-end gap-[3px] opacity-0">
          <span className="text-[5.5px] whitespace-nowrap text-slate-400">오후 12:03</span>
          <span className="rounded-[7px] rounded-tr-[3px] bg-blue-600 px-[5px] py-[2px] text-[7px] text-white">
            그럼 1시에 봬요
          </span>
        </span>
        <span className="absolute top-[90px] left-[10px] h-[15px] w-[122px] rounded-full border border-slate-300">
          <span className="thumb-anim thumb-msggroup-draft absolute top-[3px] left-[6px] text-[7px]">
            그럼 1시에 봬요
          </span>
        </span>
        <span className="absolute top-[90px] left-[136px] grid h-[15px] w-[30px] place-items-center rounded-full bg-blue-600 text-[6.5px] font-medium text-white">
          보내기
        </span>
        <ThumbCursor motion="thumb-msggroup-cursor" />
      </div>
    </ThumbStage>
  );
}
