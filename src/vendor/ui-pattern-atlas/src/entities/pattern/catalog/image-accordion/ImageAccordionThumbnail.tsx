import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const WALKS = [
  ["한강", "from-sky-200 via-sky-400 to-cyan-700"],
  ["서울숲", "from-lime-100 via-lime-400 to-green-800"],
  ["남산", "from-amber-200 via-orange-400 to-rose-600"],
  ["북촌", "from-stone-200 via-stone-400 to-stone-700"],
] as const;

function Panels({ open }: { readonly open: number }) {
  return (
    <div className="flex h-full gap-[4px]">
      {WALKS.map(([label, tone], index) => (
        <span
          key={label}
          className={`relative h-full overflow-hidden rounded-[6px] bg-linear-to-b ${tone}`}
          style={{ width: index === open ? 86 : 18 }}
        >
          {index === open ? (
            <span className="absolute bottom-[5px] left-[5px] rounded-[3px] bg-black/60 px-[5px] py-[1px] text-[8px] text-white">
              {label}
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
}

/** Same walks as ImageAccordionDemo: pointing at 남산 widens it and narrows 한강. */
export function ImageAccordionThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-image-accordion contents">
        <p className="absolute top-[7px] left-[12px] text-[8px] font-semibold">서울 산책 코스</p>
        <div className="absolute top-[23px] left-[12px] h-[80px] w-[152px]">
          <div className="thumb-anim thumb-xia-first absolute inset-0">
            <Panels open={0} />
          </div>
          <div className="thumb-anim thumb-xia-third absolute inset-0" style={{ opacity: 0 }}>
            <Panels open={2} />
          </div>
        </div>
        <ThumbCursor motion="thumb-xia-cursor" />
      </div>
    </ThumbStage>
  );
}
