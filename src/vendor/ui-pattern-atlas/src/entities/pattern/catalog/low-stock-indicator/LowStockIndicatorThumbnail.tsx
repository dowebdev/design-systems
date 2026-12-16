import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";

function StockFrame({ size, subscribed = false }: { size: string; subscribed?: boolean }) {
  const out = size === "L" || size === "XL";
  return (
    <div className="absolute inset-y-[4px] left-[25px] w-[124px] rounded-[12px] border border-slate-200 px-[8px] py-[4px] text-[7px]">
      <b className="text-[9px]">린넨 셔츠</b>
      <p className="mt-[2px] text-[6px]">사이즈</p>
      <div className="flex gap-[3px]">
        {["S", "M", "L", "XL"].map((option) => (
          <span
            key={option}
            className={`grid size-[17px] place-items-center rounded border ${option === size ? "border-slate-900 font-bold" : "border-slate-300"}`}
          >
            {option}
          </span>
        ))}
      </div>
      <p
        className={`mt-[4px] flex items-center gap-[3px] ${out ? "text-slate-500" : size === "S" ? "text-emerald-700" : "text-amber-700"}`}
      >
        <i
          className={`size-[4px] bg-current ${out ? "rounded-sm" : size === "S" ? "rounded-full" : "rotate-45"}`}
        />
        {out ? "품절" : size === "S" ? "재고 있음" : "남은 수량 3개"}
      </p>
      <p className="my-[2px] h-[10px] text-[6px]">
        {out && size + (subscribed ? " 알림 신청 중" : " 알림 미신청")}
      </p>
      <span className="block rounded bg-slate-900 py-[2px] text-center font-semibold text-white">
        {out ? (subscribed ? "재입고 알림 취소" : "재입고 알림 받기") : "장바구니 담기"}
      </span>
    </div>
  );
}
export function LowStockIndicatorThumbnail() {
  return (
    <ThumbnailSequence
      rest={3}
      frames={[
        { screen: <StockFrame size="S" />, target: [61, 40] },
        { screen: <StockFrame size="M" />, target: [81, 40] },
        { screen: <StockFrame size="L" />, target: [82, 82] },
        { screen: <StockFrame size="L" subscribed />, target: [102, 40] },
        { screen: <StockFrame size="XL" />, target: [81, 40] },
        { screen: <StockFrame size="L" subscribed />, target: [82, 82] },
        { screen: <StockFrame size="L" /> },
      ]}
    />
  );
}
