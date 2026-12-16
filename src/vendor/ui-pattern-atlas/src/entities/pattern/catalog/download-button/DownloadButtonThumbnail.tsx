import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same receipt as DownloadButtonDemo: press, then the file starts to download. */
export function DownloadButtonThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-download-button contents">
        <div className="absolute top-[16px] left-[16px] h-[80px] w-[144px] rounded-[8px] border border-slate-200">
          <p className="absolute top-[10px] left-[11px] text-[9px] font-semibold">
            주문 1024 영수증
          </p>
          <span className="absolute top-[28px] left-[11px] flex h-[21px] w-[120px] items-center justify-center gap-[4px] rounded-[5px] bg-blue-600 text-[8px] text-white">
            <svg viewBox="0 0 20 20" className="size-[9px]">
              <path
                d="M10 3v9m-3.5-3.5L10 12l3.5-3.5M4 16h12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <b className="font-semibold">다운로드</b> TXT, 1KB 미만
          </span>
          <p className="thumb-anim thumb-ydl-done absolute top-[56px] left-[11px] text-[7px] whitespace-nowrap text-slate-600">
            영수증_1024.txt를 내려받기 시작했어요
          </p>
        </div>
        <ThumbCursor motion="thumb-ydl-cursor" />
      </div>
    </ThumbStage>
  );
}
