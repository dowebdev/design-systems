import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/**
 * Same chat as MessageRetryDemo: with 인터넷 연결 off the message fails, turning it on and
 * pressing 재전송 delivers it.
 */
export function MessageRetryThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-message-retry contents">
        <span className="absolute top-[8px] left-[12px] flex items-center gap-[4px] text-[7px] text-slate-700">
          <span className="relative size-[8px] rounded-[2px] border border-slate-400">
            <span className="thumb-anim thumb-retry-check absolute inset-0 grid place-items-center bg-blue-600 text-[6px] leading-none text-white opacity-0">
              ✓
            </span>
          </span>
          인터넷 연결
        </span>
        <span className="thumb-anim thumb-retry-row absolute top-[30px] right-[12px] flex items-end gap-[4px] opacity-0">
          <span className="relative size-[9px]">
            <span className="thumb-anim thumb-retry-spin absolute inset-[1px] rounded-full border-[1.5px] border-slate-300 border-t-slate-600" />
            <span className="thumb-anim thumb-retry-bang absolute inset-0 grid place-items-center rounded-full bg-rose-600 text-[6px] font-bold text-white opacity-0">
              !
            </span>
            <span className="thumb-anim thumb-retry-time absolute right-0 bottom-0 text-[5.5px] whitespace-nowrap text-slate-400 opacity-0">
              오후 3:20
            </span>
          </span>
          <span className="thumb-anim thumb-retry-bubble rounded-[7px] bg-blue-600 px-[5px] py-[2px] text-[7px] text-white">
            지금 출발해요
          </span>
        </span>
        <span className="thumb-anim thumb-retry-actions absolute top-[46px] right-[12px] flex items-center gap-[4px] text-[6px] opacity-0">
          <span className="text-rose-700">전송 실패</span>
          <span className="rounded-[3px] border border-slate-300 px-[4px] py-[1px] font-medium">
            재전송
          </span>
          <span className="px-[3px] text-slate-500">삭제</span>
        </span>
        <span className="absolute top-[91px] left-[10px] h-[15px] w-[122px] rounded-full border border-slate-300">
          <span className="thumb-anim thumb-retry-draft absolute top-[3px] left-[6px] text-[7px]">
            지금 출발해요
          </span>
        </span>
        <span className="absolute top-[91px] left-[136px] grid h-[15px] w-[30px] place-items-center rounded-full bg-blue-600 text-[6.5px] font-medium text-white">
          보내기
        </span>
        <ThumbCursor motion="thumb-retry-cursor" />
      </div>
    </ThumbStage>
  );
}
