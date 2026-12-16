import { ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same ending as AutoplayNextDemo: 다음 동영상 counts down from 5 and starts on its own. */
export function AutoplayNextThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-autoplay-next contents">
        <span className="absolute top-[8px] left-[8px] h-[96px] w-[160px] overflow-hidden rounded-[5px] bg-linear-to-br from-slate-700 to-slate-900 text-white">
          <span className="thumb-anim thumb-upnext-card absolute inset-0">
            <span className="absolute top-[6px] left-[7px] text-[6.5px] text-slate-300">
              성수동 골목 산책 · 끝
            </span>
            <span className="absolute top-[22px] left-[24px] h-[66px] w-[112px] rounded-[4px] bg-slate-900/90 p-[6px]">
              <span className="block text-[6px] text-slate-300">다음 동영상</span>
              <span className="block text-[7.5px] font-semibold whitespace-nowrap">
                망원 한강공원 산책
              </span>
              <span className="mt-[4px] flex items-center gap-[3px] text-[6px] text-slate-300">
                <svg viewBox="0 0 20 20" className="size-[9px] -rotate-90">
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.3"
                    strokeWidth="2.5"
                  />
                  <circle
                    className="thumb-anim thumb-upnext-ring"
                    cx="10"
                    cy="10"
                    r="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    strokeDasharray="50.27"
                    strokeDashoffset="50.27"
                  />
                </svg>
                <span className="relative">
                  {[5, 4, 3, 2, 1].map((seconds) => (
                    <span
                      key={seconds}
                      className={`thumb-anim thumb-upnext-s${seconds} ${seconds === 5 ? "" : "absolute top-0 left-0 opacity-0"} whitespace-nowrap`}
                    >
                      {seconds}초 후 재생
                    </span>
                  ))}
                </span>
              </span>
              <span className="absolute bottom-[6px] left-[6px] grid h-[13px] w-[48px] place-items-center rounded-[3px] bg-white/15 text-[6.5px]">
                취소
              </span>
              <span className="absolute right-[6px] bottom-[6px] grid h-[13px] w-[48px] place-items-center rounded-[3px] bg-white text-[6.5px] font-medium text-slate-900">
                지금 재생
              </span>
            </span>
          </span>
          <span className="thumb-anim thumb-upnext-next absolute inset-0 grid place-items-center text-[7.5px] font-medium whitespace-nowrap opacity-0">
            재생 중: 망원 한강공원 산책
          </span>
        </span>
      </div>
    </ThumbStage>
  );
}
