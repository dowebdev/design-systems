import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same level as LevelProgressDemo: 사진 올리기 twice fills Lv.3 새싹 and starts Lv.4 나무 with 20 XP. */
export function LevelProgressThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-level-progress contents">
        <span className="absolute top-[10px] left-[14px] text-[10px] font-bold">
          <span className="thumb-anim thumb-level-before">Lv.3 새싹</span>
          <span className="thumb-anim thumb-level-after absolute top-0 left-0 whitespace-nowrap opacity-0">
            Lv.4 나무
          </span>
        </span>
        <span className="absolute top-[13px] right-[14px] text-[6.5px] whitespace-nowrap text-slate-500">
          <span className="thumb-anim thumb-level-x1">320 / 500 XP</span>
          <span className="thumb-anim thumb-level-x2 absolute top-0 right-0 opacity-0">
            420 / 500 XP
          </span>
          <span className="thumb-anim thumb-level-after absolute top-0 right-0 opacity-0">
            20 / 600 XP
          </span>
        </span>
        <span className="absolute top-[28px] left-[14px] h-[6px] w-[148px] overflow-hidden rounded-full bg-slate-200">
          <span
            style={{ width: "64%" }}
            className="thumb-anim thumb-level-fill block h-full rounded-full bg-linear-to-r from-emerald-500 to-emerald-600"
          />
        </span>
        <span className="absolute top-[39px] left-[14px] text-[6.5px] whitespace-nowrap text-slate-600">
          <span className="thumb-anim thumb-level-x1">다음 Lv.4 나무 · 180 XP 남음</span>
          <span className="thumb-anim thumb-level-x2 absolute top-0 left-0 opacity-0">
            다음 Lv.4 나무 · 80 XP 남음
          </span>
          <span className="thumb-anim thumb-level-after absolute top-0 left-0 opacity-0">
            다음 Lv.5 숲 · 580 XP 남음
          </span>
        </span>
        <span className="absolute top-[58px] left-[14px] grid h-[17px] w-[72px] place-items-center rounded-[4px] border border-slate-300 text-[6.5px] whitespace-nowrap">
          리뷰 쓰기 +50 XP
        </span>
        <span className="absolute top-[58px] left-[90px] grid h-[17px] w-[72px] place-items-center rounded-[4px] border border-slate-300 text-[6.5px] whitespace-nowrap">
          사진 올리기 +100 XP
        </span>
        <span className="thumb-anim thumb-level-after absolute top-[86px] left-0 w-full text-center text-[7px] font-semibold text-emerald-700 opacity-0">
          레벨이 올랐어요: Lv.4 나무
        </span>
        <ThumbCursor motion="thumb-level-cursor" />
      </div>
    </ThumbStage>
  );
}
