import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const SIZES = ["작게", "보통", "크게"] as const;

/** Same settings as CaptionSettingsDemo: switch 자막 on, then 크게 enlarges the caption. */
export function CaptionSettingsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-caption-settings contents">
        <span className="absolute top-[6px] left-[12px] h-[50px] w-[152px] rounded-[4px] bg-linear-to-br from-slate-700 to-slate-900">
          <span className="thumb-anim thumb-caption-text absolute bottom-[5px] left-1/2 origin-bottom -translate-x-1/2 rounded-[2px] bg-black/80 px-[3px] text-[6px] whitespace-nowrap text-white opacity-0">
            오늘은 성수동 골목을 걸어 볼게요
          </span>
        </span>
        <span className="absolute top-[64px] left-[12px] text-[7px] font-medium">자막</span>
        <span className="thumb-anim thumb-caption-switch absolute top-[62px] left-[144px] h-[11px] w-[20px] rounded-full bg-slate-300">
          <span className="thumb-anim thumb-caption-knob absolute top-[1.5px] left-[1.5px] size-[8px] rounded-full bg-white" />
        </span>
        <span className="thumb-anim thumb-caption-rows absolute top-[78px] left-[12px] h-[30px] w-[152px] opacity-50">
          <span className="absolute top-[2px] left-0 text-[7px]">언어</span>
          <span className="absolute top-0 right-0 rounded-[3px] border border-slate-300 px-[4px] text-[6.5px]">
            한국어
          </span>
          <span className="absolute top-[18px] left-0 text-[7px]">글자 크기</span>
          <span className="absolute top-[15px] right-0 flex rounded-[3px] border border-slate-300 p-[1px]">
            {SIZES.map((size) => (
              <span key={size} className="relative rounded-[2px] px-[4px] text-[6.5px]">
                {size}
                {size === "보통" ? (
                  <span className="thumb-anim thumb-caption-medium absolute inset-0 rounded-[2px] bg-slate-900 px-[4px] text-white">
                    보통
                  </span>
                ) : null}
                {size === "크게" ? (
                  <span className="thumb-anim thumb-caption-large absolute inset-0 rounded-[2px] bg-slate-900 px-[4px] text-white opacity-0">
                    크게
                  </span>
                ) : null}
              </span>
            ))}
          </span>
        </span>
        <ThumbCursor motion="thumb-caption-cursor" />
      </div>
    </ThumbStage>
  );
}
