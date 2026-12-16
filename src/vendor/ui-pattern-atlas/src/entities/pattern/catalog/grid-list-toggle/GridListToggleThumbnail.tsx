import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const PRODUCTS = [
  { name: "무선 마우스", price: "38,000원", color: "bg-sky-200" },
  { name: "기계식 키보드", price: "89,000원", color: "bg-amber-200" },
  { name: "모니터 받침대", price: "45,000원", color: "bg-emerald-200" },
  { name: "USB 허브", price: "29,000원", color: "bg-rose-200" },
] as const;

/** Same products as GridListToggleDemo: the list button lines them up as rows, the grid button tiles them again. */
export function GridListToggleThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-grid-list-toggle contents">
        <span className="absolute top-[8px] left-[10px] text-[7.5px] font-medium">상품 4개</span>
        <span className="absolute top-[5px] left-[130px] flex h-[15px] w-[36px] rounded-[4px] bg-slate-100 p-[1.5px]">
          <span className="thumb-anim thumb-gridlist-pill absolute top-[1.5px] left-[1.5px] h-[12px] w-[16px] rounded-[3px] bg-white shadow-sm" />
          <span className="relative grid w-[16px] place-items-center text-[7px]">▦</span>
          <span className="relative ml-[1px] grid w-[16px] place-items-center text-[7px]">☰</span>
        </span>
        <span className="thumb-anim thumb-gridlist-grid absolute top-[26px] left-[10px] grid w-[156px] grid-cols-2 gap-[4px]">
          {PRODUCTS.map((product) => (
            <span
              key={product.name}
              className="h-[39px] rounded-[4px] border border-slate-200 p-[3px]"
            >
              <span className={`block h-[16px] rounded-[2px] ${product.color}`} />
              <span className="block text-[6px] leading-[9px] whitespace-nowrap">
                {product.name}
              </span>
              <span className="block text-[6px] leading-[8px] font-semibold">{product.price}</span>
            </span>
          ))}
        </span>
        <span className="thumb-anim thumb-gridlist-list absolute top-[26px] left-[10px] w-[156px] opacity-0">
          {PRODUCTS.map((product) => (
            <span
              key={product.name}
              className="flex h-[20px] items-center gap-[6px] border-b border-slate-100"
            >
              <span className={`size-[14px] shrink-0 rounded-[2px] ${product.color}`} />
              <span className="text-[6.5px] whitespace-nowrap">{product.name}</span>
              <span className="ml-auto text-[6.5px] font-semibold whitespace-nowrap">
                {product.price}
              </span>
            </span>
          ))}
        </span>
        <ThumbCursor motion="thumb-gridlist-cursor" />
      </div>
    </ThumbStage>
  );
}
