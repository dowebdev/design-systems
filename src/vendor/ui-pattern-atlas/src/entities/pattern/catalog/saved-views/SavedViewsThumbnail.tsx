import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";

function Screen({
  unpaid = false,
  typed = false,
  saved = false,
}: {
  readonly unpaid?: boolean;
  readonly typed?: boolean;
  readonly saved?: boolean;
}) {
  return (
    <div className="absolute inset-x-[8px] top-[6px] space-y-[3px] text-[7px]">
      <b>주문 보기</b>
      <p>{unpaid ? "☑" : "☐"} 미결제 ☐ 내 담당 ☐ 오래된 순</p>
      <p className="rounded bg-slate-100 px-[4px] py-[3px]">
        {unpaid ? "A-17 · A-16" : "A-18 · A-17 · A-16"}
      </p>
      <p className="text-[6px]">보기 이름</p>
      <div className="flex gap-[4px]">
        <span className="h-[14px] flex-1 rounded border border-slate-300 px-[3px]">
          {typed ? "미결제" : ""}
        </span>
        <span className="rounded bg-indigo-700 px-[5px] py-[2px] text-white">저장</span>
      </div>
      {saved && (
        <span className="inline-block rounded-full bg-indigo-50 px-[4px] py-[2px] text-indigo-800">
          미결제
        </span>
      )}
    </div>
  );
}
export function SavedViewsThumbnail() {
  return (
    <ThumbnailSequence
      rest={5}
      frames={[
        { screen: <Screen />, target: [12, 24] },
        { screen: <Screen unpaid />, target: [45, 70] },
        { screen: <Screen unpaid typed />, target: [157, 70] },
        { screen: <Screen unpaid saved />, target: [12, 24] },
        { screen: <Screen saved />, target: [21, 86] },
        { screen: <Screen unpaid saved /> },
      ]}
    />
  );
}
