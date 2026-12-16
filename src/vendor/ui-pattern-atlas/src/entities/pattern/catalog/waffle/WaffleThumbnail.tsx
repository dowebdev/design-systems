import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const APPS = [
  ["메일", "bg-rose-200"],
  ["채팅", "bg-violet-200"],
  ["일정", "bg-sky-200"],
  ["메모", "bg-amber-200"],
  ["사진", "bg-emerald-200"],
  ["설정", "bg-slate-200"],
];

/** Same header as WaffleDemo: the nine dots switch apps → 메모. */
export function WaffleThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-waffle contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 text-[10px]">
          <p className="flex h-[31px] items-center border-b border-slate-100 gap-[6px] px-[7px]">
            <svg viewBox="0 0 24 24" className="size-[23px] fill-slate-700">
              {[5, 12, 19].flatMap((y) =>
                [5, 12, 19].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />),
              )}
            </svg>
            <b className="grid text-[12px]">
              <span
                className="thumb-anim thumb-waffle-t0 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                메일
              </span>
              <span className="thumb-anim thumb-waffle-t1 col-start-1 row-start-1">메모</span>
            </b>
          </p>
          <p className="px-[9px] py-[7px] text-slate-500">
            둥근 점 아홉 개 아이콘으로 다른 앱으로 이동해요
          </p>
          <div
            className="thumb-anim thumb-waffle-pop absolute top-[30px] left-[6px] grid w-[110px] grid-cols-3 gap-[2px] rounded-[8px] bg-white p-[4px] shadow-xl ring-1 ring-slate-200"
            style={{ opacity: 0 }}
          >
            {APPS.map(([name, tone]) => (
              <span
                key={name}
                className="grid justify-items-center gap-[1px] py-[1px] text-[6.5px]"
              >
                <span className={`size-[17px] rounded-full ${tone}`} />
                {name}
              </span>
            ))}
          </div>
        </div>
        <ThumbCursor motion="thumb-waffle-cursor" />
      </div>
    </ThumbStage>
  );
}
