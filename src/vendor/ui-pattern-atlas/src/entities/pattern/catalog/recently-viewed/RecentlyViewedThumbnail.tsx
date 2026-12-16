import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const SHOP = [
  { name: "머그컵", color: "bg-amber-200" },
  { name: "린넨 셔츠", color: "bg-sky-200" },
  { name: "캔버스 백", color: "bg-emerald-200" },
] as const;

function Strip({ names }: { readonly names: readonly string[] }) {
  return names.map((name, index) => (
    <span
      key={name}
      className="absolute top-[78px] w-[46px] text-[7px] leading-[10px] text-slate-700"
      style={{ left: 10 + index * 51 }}
    >
      <span
        className={`block h-[18px] rounded-[4px] ${SHOP.find((item) => item.name === name)?.color}`}
      />
      {name}
    </span>
  ));
}

/** Same shop as RecentlyViewedDemo: 머그컵, then 캔버스 백, which goes in front. */
export function RecentlyViewedThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-recently-viewed contents">
        {SHOP.map((item, index) => (
          <span
            key={item.name}
            className="absolute top-[8px] w-[48px] rounded-[5px] border border-slate-200 p-[3px] text-center text-[7px] leading-[11px] font-medium"
            style={{ left: 10 + index * 54 }}
          >
            <span className={`block h-[24px] rounded-[3px] ${item.color}`} />
            {item.name}
          </span>
        ))}
        <p className="absolute top-[62px] left-[10px] text-[8px] font-semibold">최근 본 상품</p>
        <p className="thumb-anim thumb-xrv-some absolute top-[63px] right-[10px] text-[7px] text-slate-600 underline">
          지우기
        </p>
        <p className="thumb-anim thumb-xrv-none absolute top-[80px] left-[10px] text-[7.5px] text-slate-500 opacity-0">
          아직 본 상품이 없어요
        </p>
        <div className="thumb-anim thumb-xrv-one opacity-0">
          <Strip names={["머그컵"]} />
        </div>
        <div className="thumb-anim thumb-xrv-two">
          <Strip names={["캔버스 백", "머그컵"]} />
        </div>
        <ThumbCursor motion="thumb-xrv-cursor" />
      </div>
    </ThumbStage>
  );
}
