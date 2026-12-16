import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";
const scopes = ["이번 일정만", "이번 및 이후 일정", "모든 일정"];
function Screen({ step }: { step: number }) {
  const saved = step === 3;
  return (
    <div className="absolute inset-x-[6px] top-[6px] space-y-[4px] rounded-md border border-slate-200 p-[5px] text-[6px]">
      <b className="text-[8px]">6월 월요 회의</b>
      <div className="grid grid-cols-5 gap-[2px]">
        {["6/1", "6/8", "6/15", "6/22", "6/29"].map((date, i) => {
          const affected = step >= 2 || (step === 1 ? i >= 2 : i === 2);
          return (
            <span
              key={date}
              className={`grid place-items-center rounded border py-[2px] ${affected && !saved ? "border-blue-400 bg-blue-50" : "border-slate-200"} ${i === 2 && !saved ? "ring-1 ring-blue-600" : ""}`}
            >
              <b>{date}</b>
              <span>{affected && step >= 0 ? "11:00" : "10:00"}</span>
            </span>
          );
        })}
      </div>
      {!saved && (
        <>
          <p>변경할 시간 {step < 0 ? "10:00" : "11:00"}</p>
          <div className="flex justify-between">
            {scopes.map((s, i) => (
              <span key={s}>
                {i === Math.max(0, step) ? "◉" : "○"} {s}
              </span>
            ))}
          </div>
        </>
      )}
      <div className="flex items-center gap-[4px]">
        <span className="mr-auto text-blue-800">
          {step < 0 ? 0 : [1, 3, 5, 5][step]}회 변경 {saved ? "완료" : "예정"}
        </span>
        {!saved && (
          <>
            <span>취소</span>
            <b className="rounded bg-blue-700 px-[4px] py-[2px] text-white">저장</b>
          </>
        )}
      </div>
    </div>
  );
}
export function RecurringEventScopeThumbnail() {
  return (
    <ThumbnailSequence
      rest={1}
      frames={[
        { screen: <Screen step={-1} />, target: [44, 53] },
        { screen: <Screen step={0} />, target: [90, 65] },
        { screen: <Screen step={1} />, target: [148, 65] },
        { screen: <Screen step={2} />, target: [154, 80] },
        { screen: <Screen step={3} /> },
      ]}
    />
  );
}
