import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";

const samples = [
  ["A-1021", "김하늘", "결제 완료"],
  ["A-1022", "이도윤", "배송 중"],
  ["A-1023", "박서준", "결제 완료"],
  ["A-1024", "최유나", "배송 완료"],
];
function Box({ state }: { state: "on" | "off" | "mixed" }) {
  return (
    <span
      className={`inline-grid size-[7px] place-items-center rounded-[1px] border leading-none ${state === "off" ? "border-slate-400" : "border-blue-600 bg-blue-600 text-white"}`}
    >
      {state === "off" ? "" : state === "mixed" ? "−" : "✓"}
    </span>
  );
}
function OrdersFrame({ step }: { step: number }) {
  const count = [0, 20, 248, 247, 0][step];
  const archived = step === 4;
  return (
    <div className="absolute inset-x-[5px] top-[5px] text-[6px]">
      <div className="flex justify-between">
        <span>검색 결과 {archived ? "1개 · 247개 보관" : "248개"}</span>
        <span>이전 1/{archived ? 1 : 13} 다음</span>
      </div>
      <div className="mt-[3px] overflow-hidden rounded border border-slate-200">
        <div
          className={`flex h-[17px] items-center gap-[3px] px-[3px] ${count ? "bg-blue-50" : ""}`}
        >
          {!!count && (
            <>
              <b>{count}개 선택</b>
              {step === 1 && (
                <span className="text-blue-800 underline">검색 결과 248개 모두 선택</span>
              )}
              <span className="underline">선택 해제</span>
              <span className="ml-auto rounded-sm bg-slate-900 px-[2px] py-px text-white">
                보관하기
              </span>
            </>
          )}
        </div>
        <div className="grid h-[13px] grid-cols-[15px_1fr_1fr_1fr] items-center bg-slate-100 px-[4px]">
          <Box state={step === 3 ? "mixed" : count ? "on" : "off"} />
          <span>주문 번호</span>
          <span>고객</span>
          <span>상태</span>
        </div>
        {samples.slice(0, archived ? 1 : 4).map(([id, name, status], i) => {
          const checked = Boolean(count) && !(step === 3 && i === 0);
          return (
            <div
              key={id}
              className={`grid h-[14px] grid-cols-[15px_1fr_1fr_1fr] items-center border-t border-slate-100 px-[4px] ${checked ? "bg-blue-50/60" : ""}`}
            >
              <Box state={checked ? "on" : "off"} />
              <span>{id}</span>
              <span>{name}</span>
              <span>{status}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function SelectableTableThumbnail() {
  return (
    <ThumbnailSequence
      rest={1}
      frames={[
        { screen: <OrdersFrame step={0} />, target: [13, 41] },
        { screen: <OrdersFrame step={1} />, target: [66, 25] },
        { screen: <OrdersFrame step={2} />, target: [13, 53] },
        { screen: <OrdersFrame step={3} />, target: [153, 25] },
        { screen: <OrdersFrame step={4} /> },
      ]}
    />
  );
}
