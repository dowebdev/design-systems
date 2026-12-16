import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Chevron({ className }: { readonly className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-[19px] fill-none stroke-current stroke-2 ${className}`}
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/** Same settings as ChevronDemo: › on 알림 moves forward; ‹ 설정 leads back. */
export function ChevronThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-chevron contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 text-[10px]">
          <div
            className="thumb-anim thumb-chev-list absolute inset-0 bg-white"
            style={{ opacity: 0 }}
          >
            <p className="flex h-[25px] items-center border-b border-slate-100 px-[9px] text-[12px] font-bold">
              설정
            </p>
            {["알림", "개인정보", "화면"].map((row) => (
              <p
                key={row}
                className="flex h-[25px] items-center justify-between border-b border-slate-100 pr-[6px] pl-[9px]"
              >
                {row}
                <Chevron className="text-slate-400" />
              </p>
            ))}
          </div>
          <div className="thumb-anim thumb-chev-detail absolute inset-0 bg-white">
            <p className="flex h-[31px] items-center gap-[6px] border-b border-slate-100 px-[4px]">
              <span className="flex items-center text-blue-700">
                <Chevron className="rotate-180" />
                설정
              </span>
              <b className="text-[12px]">알림</b>
            </p>
            <p className="px-[9px] py-[7px] text-slate-600">알림 설정 화면</p>
          </div>
        </div>
        <ThumbCursor motion="thumb-chev-cursor" />
      </div>
    </ThumbStage>
  );
}
