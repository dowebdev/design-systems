import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/**
 * Same chat as MessageReplyDemo: 답장 on 김하늘's first message opens the reply strip, sending
 * quotes it in the new bubble, and the quote jumps back to the original.
 */
export function MessageReplyThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-message-reply contents">
        <span className="absolute top-[6px] left-[10px] flex items-center gap-[5px]">
          <span className="thumb-anim thumb-reply-origin rounded-[7px] bg-slate-100 px-[5px] py-[2px] text-[7px] whitespace-nowrap">
            토요일에 망원 한강공원 갈래요?
          </span>
          <span className="text-[6px] text-slate-500">답장</span>
        </span>
        <span className="absolute top-[21px] left-[10px] flex items-center gap-[5px]">
          <span className="rounded-[7px] bg-slate-100 px-[5px] py-[2px] text-[7px]">
            자전거도 빌릴 수 있대요
          </span>
          <span className="text-[6px] text-slate-500">답장</span>
        </span>
        <span className="absolute top-[36px] right-[10px] flex items-center gap-[5px]">
          <span className="text-[6px] text-slate-500">답장</span>
          <span className="rounded-[7px] bg-blue-600 px-[5px] py-[2px] text-[7px] text-white">
            몇 시에 만나요?
          </span>
        </span>
        <span className="thumb-anim thumb-reply-new absolute top-[52px] right-[29px] w-[100px] rounded-[7px] bg-blue-600 px-[5px] py-[3px] text-[7px] text-white opacity-0">
          <span className="mb-[2px] block rounded-[3px] border-l-[1.5px] border-white/70 bg-white/15 px-[3px] py-[1px] text-[5.5px] leading-[7px]">
            <span className="block font-medium">김하늘</span>
            <span className="block truncate">토요일에 망원 한강공원 갈래요?</span>
          </span>
          좋아요, 10시 어때요?
        </span>
        <span className="thumb-anim thumb-reply-bar absolute top-[66px] left-[10px] h-[20px] w-[156px] rounded-[4px] bg-slate-100 px-[6px] py-[2px] opacity-0">
          <span className="block border-l-[1.5px] border-blue-600 pl-[3px] text-[5.5px] leading-[7.5px]">
            <span className="block font-medium text-blue-700">김하늘 님에게 답장</span>
            <span className="block text-slate-600">토요일에 망원 한강공원 갈래요?</span>
          </span>
          <span className="absolute top-[5px] right-[6px] text-[7px] text-slate-500">✕</span>
        </span>
        <span className="absolute top-[91px] left-[10px] h-[15px] w-[122px] rounded-full border border-slate-300">
          <span className="thumb-anim thumb-reply-draft absolute top-[3px] left-[6px] text-[7px]">
            좋아요, 10시 어때요?
          </span>
        </span>
        <span className="absolute top-[91px] left-[136px] grid h-[15px] w-[30px] place-items-center rounded-full bg-blue-600 text-[6.5px] font-medium text-white">
          보내기
        </span>
        <ThumbCursor motion="thumb-reply-cursor" />
      </div>
    </ThumbStage>
  );
}
