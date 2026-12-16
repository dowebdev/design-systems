import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const APPS = [
  ["메일", "bg-rose-200"],
  ["캘린더", "bg-sky-200"],
  ["드라이브", "bg-amber-200"],
  ["문서", "bg-blue-200"],
  ["사진", "bg-emerald-200"],
  ["지도", "bg-lime-200"],
];

/** Same header as BentoDemo: the nine squares open the app list → 캘린더. */
export function BentoThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-bento contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 text-[10px]">
          <p className="flex h-[31px] items-center border-b border-slate-100 justify-between px-[9px]">
            <b className="grid text-[12px]">
              <span
                className="thumb-anim thumb-bento-t0 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                메일
              </span>
              <span className="thumb-anim thumb-bento-t1 col-start-1 row-start-1">캘린더</span>
            </b>
            <svg viewBox="0 0 24 24" className="size-[23px] fill-slate-700">
              {[4, 10.5, 17].flatMap((y) =>
                [4, 10.5, 17].map((x) => (
                  <rect key={`${x}-${y}`} x={x} y={y} width="3.5" height="3.5" rx="0.6" />
                )),
              )}
            </svg>
          </p>
          <p className="px-[9px] py-[7px] text-slate-500">
            사각형 아홉 개 아이콘으로 다른 앱으로 이동해요
          </p>
          <div
            className="thumb-anim thumb-bento-pop absolute top-[30px] right-[6px] grid w-[110px] grid-cols-3 gap-[2px] rounded-[8px] bg-white p-[4px] shadow-xl ring-1 ring-slate-200"
            style={{ opacity: 0 }}
          >
            {APPS.map(([name, tone]) => (
              <span
                key={name}
                className="grid justify-items-center gap-[1px] py-[1px] text-[6.5px]"
              >
                <span className={`size-[17px] rounded-[5px] ${tone}`} />
                {name}
              </span>
            ))}
          </div>
        </div>
        <ThumbCursor motion="thumb-bento-cursor" />
      </div>
    </ThumbStage>
  );
}
