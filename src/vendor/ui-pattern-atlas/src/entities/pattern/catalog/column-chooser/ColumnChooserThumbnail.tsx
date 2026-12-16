import { MiniTable, ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";

function Screen({ amount }: { readonly amount: boolean }) {
  return (
    <div className="absolute inset-x-[7px] top-[10px] space-y-[6px]">
      <p className="font-semibold">표시할 열</p>
      <div className="flex items-center justify-between text-[6.5px]">
        <span>{amount ? "☑" : "☐"} 금액</span>
        <span>☑ 택배사</span>
        <span>☑ 송장 번호</span>
        <span className="text-indigo-700">기본값</span>
      </div>
      <MiniTable
        headers={["주문", ...(amount ? ["금액"] : []), "택배사", "송장 번호"]}
        rows={[
          ["A-17", ...(amount ? ["32,000원"] : []), "한빛", "1024"],
          ["A-18", ...(amount ? ["18,000원"] : []), "새봄", "1025"],
        ]}
      />
    </div>
  );
}
export function ColumnChooserThumbnail() {
  return (
    <ThumbnailSequence
      rest={1}
      frames={[
        { screen: <Screen amount />, target: [12, 32] },
        { screen: <Screen amount={false} />, target: [151, 32] },
      ]}
    />
  );
}
