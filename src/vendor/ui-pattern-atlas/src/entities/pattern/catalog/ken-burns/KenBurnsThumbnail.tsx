import { ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same picture as KenBurnsDemo: it drifts closer and back while the caption stays. */
export function KenBurnsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-ken-burns contents">
        <div className="absolute top-[8px] left-[12px] h-[95px] w-[152px] overflow-hidden rounded-[8px]">
          <div className="thumb-anim thumb-xkb-drift">
            <svg viewBox="0 0 320 200" className="block w-full">
              <rect width="320" height="200" className="fill-amber-200" />
              <rect width="320" height="90" className="fill-orange-300" />
              <circle cx="226" cy="84" r="30" className="fill-rose-500" />
              <path
                d="M0 112 60 84l44 20 52-34 60 38 46-22 58 26v30H0Z"
                className="fill-indigo-900"
              />
              <rect y="120" width="320" height="80" className="fill-indigo-500" />
              <path
                d="M196 132h62M208 146h40M214 160h28"
                className="stroke-rose-300"
                strokeWidth="4"
              />
            </svg>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-[7px] pt-[16px] pb-[5px] text-[11px] font-bold text-white">
            한강 노을
          </div>
          <span className="absolute top-[5px] right-[5px] rounded-[3px] bg-black/60 px-[4px] py-[1px] text-[6.5px] text-white">
            멈추기
          </span>
        </div>
      </div>
    </ThumbStage>
  );
}
