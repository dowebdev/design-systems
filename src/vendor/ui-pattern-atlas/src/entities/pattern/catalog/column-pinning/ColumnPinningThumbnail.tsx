import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";
const columns = [
  ["1월", "410만", "310만"],
  ["2월", "425만", "325만"],
  ["3월", "430만", "350만"],
  ["4월", "442만", "370만"],
  ["5월", "450만", "380만"],
  ["6월", "480만", "390만"],
];
function Column({ items }: { readonly items: readonly string[] }) {
  return (
    <div className="w-[38px] shrink-0 text-right text-[7px]">
      {items.map((item, index) => (
        <p
          key={item}
          className={`h-[16px] px-[4px] leading-[16px] ${index === 0 ? "bg-slate-100 font-semibold" : "border-b border-slate-100 bg-white"}`}
        >
          {item}
        </p>
      ))}
    </div>
  );
}
export function ColumnPinningThumbnail() {
  return (
    <ThumbStage>
      <div className="absolute top-[10px] left-[12px] flex items-center gap-[3px]">
        <span className="relative grid size-[8px] place-items-center rounded-[1px] border border-slate-400">
          <span className="thumb-anim thumb-pin-checked leading-none">✓</span>
        </span>
        지점 열 고정
      </div>
      <div className="absolute top-[34px] left-[12px] flex w-[152px] overflow-hidden rounded border border-slate-200">
        <div className="relative z-10 shrink-0">
          <Column items={["지점", "강남점", "홍대점"]} />
          <span className="thumb-anim thumb-pin-checked absolute inset-y-0 right-0 border-r border-indigo-500" />
        </div>
        <div className="thumb-anim thumb-pin-months flex">
          {columns.map((items) => (
            <Column key={items[0]} items={items} />
          ))}
        </div>
      </div>
      <div className="absolute top-[86px] left-[12px] h-[4px] w-[152px] rounded bg-slate-100">
        <div className="thumb-anim thumb-pin-scroll h-full w-[82px] rounded bg-slate-400" />
      </div>
      <ThumbCursor motion="thumb-pin-pointer" />
    </ThumbStage>
  );
}
