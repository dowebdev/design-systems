import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const COMMENTS = [
  { name: "김하늘", text: "골목 사진 너무 좋아요" },
  { name: "박서준", text: "다음엔 망원동도 가 주세요" },
  { name: "이도윤", text: "카페 이름이 궁금해요" },
  { name: "최유나", text: "주말에 가 봐야겠어요" },
] as const;

/**
 * Same page as MiniPlayerDemo: scrolling down to the comments docks the video in the corner,
 * and tapping it scrolls back up to the full player.
 */
export function MiniPlayerThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-mini-player contents">
        <span className="thumb-anim thumb-miniplayer-page absolute top-0 left-0 w-full">
          <span className="grid h-[58px] w-full place-items-center bg-linear-to-br from-slate-700 to-slate-900 text-[7px] text-white">
            재생 중
          </span>
          <span className="block px-[10px] pt-[6px] text-[8px] font-semibold">
            성수동 골목 산책
          </span>
          {COMMENTS.map((comment) => (
            <span
              key={comment.name}
              className="block px-[10px] pt-[5px] text-[6.5px] leading-[9px]"
            >
              <span className="block font-medium">{comment.name}</span>
              <span className="block text-slate-600">{comment.text}</span>
            </span>
          ))}
        </span>
        <span className="thumb-anim thumb-miniplayer-dock absolute right-[6px] bottom-[6px] flex h-[22px] w-[104px] items-center gap-[4px] rounded-[4px] border border-slate-200 bg-white px-[3px] opacity-0 shadow-md">
          <span className="h-[15px] w-[26px] shrink-0 rounded-[2px] bg-linear-to-br from-slate-700 to-slate-900" />
          <span className="flex-1 truncate text-[6.5px] font-medium">성수동 골목 산책</span>
          <svg viewBox="0 0 20 20" className="size-[8px] shrink-0 fill-current">
            <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" />
          </svg>
          <svg viewBox="0 0 20 20" className="size-[8px] shrink-0">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span className="absolute bottom-0 left-0 h-[1.5px] w-[40%] bg-red-600" />
        </span>
        <ThumbCursor motion="thumb-miniplayer-cursor" />
      </div>
    </ThumbStage>
  );
}
