import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Bag() {
  return (
    <svg viewBox="0 0 320 200" className="block h-[95px] w-[152px]">
      <rect width="320" height="200" className="fill-stone-200" />
      <path d="M100 30h120l8 160H92Z" className="fill-amber-900" />
      <rect x="100" y="22" width="120" height="16" rx="3" className="fill-amber-950" />
      <rect x="116" y="72" width="88" height="84" rx="4" className="fill-amber-50" />
      <text x="160" y="94" textAnchor="middle" className="fill-amber-950 text-[15px] font-bold">
        아침 원두
      </text>
      <path d="M126 102h68" className="stroke-amber-900" />
      <text x="160" y="119" textAnchor="middle" className="fill-amber-900 text-[9px]">
        자두, 카카오, 꿀
      </text>
      <text x="160" y="134" textAnchor="middle" className="fill-amber-900 text-[9px]">
        볶은 날 12월 1일
      </text>
      <text x="160" y="148" textAnchor="middle" className="fill-amber-900 text-[9px]">
        200g
      </text>
    </svg>
  );
}

/** Same bag as ImageMagnifierDemo: the lens moves down the label and enlarges it. */
export function ImageMagnifierThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-image-magnifier contents">
        <div className="absolute top-[8px] left-[12px] h-[95px] w-[152px] overflow-hidden rounded-[8px]">
          <Bag />
          {/* The copy moves against the lens, so the enlarged spot stays under it. */}
          <div className="thumb-anim thumb-xim-lens absolute top-[22px] left-[49px] size-[54px] overflow-hidden rounded-full border-[1.5px] border-white bg-white shadow-lg">
            <div className="thumb-anim thumb-xim-copy absolute top-0 left-0">
              <div className="origin-top-left scale-[2.2]">
                <Bag />
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-xim-cursor" />
      </div>
    </ThumbStage>
  );
}
