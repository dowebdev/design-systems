import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

// The pointer clears the middle row, then half the top row: nine of eighteen tiles, so the rest falls away.
const ORDER = [6, 7, 8, 9, 10, 11, 5, 4, 3];

/** Same card as ScratchCardDemo: scratching past half clears it and shows 500P. */
export function ScratchCardThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-scratch-card contents">
        <span className="absolute top-[10px] left-[28px] h-[60px] w-[120px] overflow-hidden rounded-[6px] border border-slate-200 bg-white">
          <span className="absolute inset-0 grid place-items-center text-[14px] font-bold text-amber-600">
            500P
          </span>
          <span className="absolute inset-0 grid grid-cols-6">
            {Array.from({ length: 18 }, (_, tile) => {
              const step = ORDER.indexOf(tile);
              return (
                <span
                  key={tile}
                  className={`thumb-anim ${step === -1 ? "thumb-scratch-rest" : `thumb-scratch-t${step}`} bg-linear-to-br from-slate-300 to-slate-400`}
                />
              );
            })}
          </span>
          <span className="thumb-anim thumb-scratch-hint absolute inset-0 grid place-items-center text-[7px] font-medium text-slate-700">
            여기를 긁어 보세요
          </span>
        </span>
        <span className="absolute top-[76px] left-[28px] grid h-[15px] w-[120px] place-items-center rounded-[4px] border border-slate-300 text-[7px] font-medium">
          한 번에 열기
        </span>
        <span className="thumb-anim thumb-scratch-won absolute top-[96px] left-0 w-full text-center text-[7px] font-medium opacity-0">
          500P 당첨! 포인트함에 넣었어요
        </span>
        <ThumbCursor motion="thumb-scratch-cursor" />
      </div>
    </ThumbStage>
  );
}
