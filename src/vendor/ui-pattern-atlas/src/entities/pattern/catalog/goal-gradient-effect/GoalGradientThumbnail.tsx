import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Progress({ km }: { readonly km: number }) {
  const remaining = 10 - km;
  return (
    <div>
      <div className="flex justify-between">
        <b>이번 주 목표 10km</b>
        <b className="text-lime-300">{km} / 10km</b>
      </div>
      <span className="mt-[5px] block h-[5px] overflow-hidden rounded-full bg-white/15">
        <span className="block h-full rounded-full bg-lime-400" style={{ width: `${km * 10}%` }} />
      </span>
      {remaining > 0 ? (
        <span className="mt-[4px] block text-[5px] text-slate-300">
          {remaining}km만 더 달리면 목표 달성
        </span>
      ) : (
        <span className="mt-[4px] block text-[5px] text-lime-300">이번 주 10km 목표 달성!</span>
      )}
    </div>
  );
}

function Actions({ reset, done = false }: { readonly reset: boolean; readonly done?: boolean }) {
  return (
    <div className="flex gap-[3px]">
      <span
        className={`flex-1 rounded py-[3px] text-center font-bold ${
          done ? "bg-white/20 text-slate-300" : "bg-lime-400 text-slate-950"
        }`}
      >
        1km 달리기 기록
      </span>
      {reset ? (
        <span className="rounded bg-white/15 px-[5px] py-[3px] text-center text-white">초기화</span>
      ) : null}
    </div>
  );
}

const LAYER = "thumb-anim absolute inset-0 flex flex-col justify-between p-[7px]";

/** Replays GoalGradientDemo: 초반 구간 (2km) → 막판 구간 (8km), then 8 → 9 → 10km. */
export function GoalGradientThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-goal-gradient-effect contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">나이키 런 클럽</span>
          <span>이번 주 목표 10km</span>
        </div>
        <div className="absolute top-[15px] left-[12px] grid h-[12px] w-[152px] grid-cols-2 gap-[2px] rounded-[4px] bg-slate-100 p-[1.5px] text-[5px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-hm-goal-early absolute inset-0 rounded-[3px] bg-white shadow-xs" />
            <span className="relative text-slate-700">초반 구간 (2km)</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-hm-goal-near absolute inset-0 rounded-[3px] bg-white shadow-xs"
              style={{ opacity: 0 }}
            />
            <span className="relative text-slate-700">막판 구간 (8km)</span>
          </span>
        </div>
        <div className="absolute top-[30px] left-[12px] h-[76px] w-[152px] overflow-hidden rounded-[10px] bg-slate-950 text-[6px] text-white">
          <div className={`${LAYER} thumb-hm-goal-early`}>
            <Progress km={2} />
            <Actions reset={false} />
          </div>
          <div className={`${LAYER} thumb-hm-goal-a`} style={{ opacity: 0 }}>
            <Progress km={8} />
            <Actions reset={false} />
          </div>
          <div className={`${LAYER} thumb-hm-goal-b`} style={{ opacity: 0 }}>
            <Progress km={9} />
            <Actions reset />
          </div>
          <div className={`${LAYER} thumb-hm-goal-c`} style={{ opacity: 0 }}>
            <Progress km={10} />
            <Actions reset done />
          </div>
        </div>
        <ThumbCursor motion="thumb-hm-goal-cursor" />
      </div>
    </ThumbStage>
  );
}
