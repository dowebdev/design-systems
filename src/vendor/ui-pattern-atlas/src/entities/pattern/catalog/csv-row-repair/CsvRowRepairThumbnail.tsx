import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";

const lines = [8, 19, 42];
const before = ["010-1234", "010-12AB-3456", ""];
const after = ["010-2000-0008", "010-2000-0019", "010-2000-0042"];
function RepairFrame({ step }: { step: number }) {
  const editing = step > 0 && step < 5;
  return (
    <div className="absolute inset-[5px] rounded-lg border border-slate-200 px-[6px] py-[3px] text-[6px]">
      <strong className="text-[8px]">고객.csv</strong>
      <p className="mt-[2px] rounded bg-slate-100 px-[3px] py-px">
        {step === 0
          ? "가져올 행 248건"
          : step === 5
            ? "완료 248건 · 남은 행 0건"
            : "완료 245건 · 남은 행 3건"}
      </p>
      {editing && (
        <div className="mt-[2px]">
          {lines.map((line, i) => {
            const valid = step > i + 1;
            return (
              <div key={line} className="grid h-[17px] grid-cols-[37px_1fr] items-start">
                <span>{line}행 연락처</span>
                <div>
                  <p
                    className={`h-[9px] rounded-sm border px-[2px] leading-[7px] ${valid ? "border-slate-300" : "border-red-400"}`}
                  >
                    {valid ? after[i] : before[i]}
                  </p>
                  {!valid && (
                    <p className="text-[5px] leading-[7px] text-red-700">010-0000-0000 형식</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {step < 5 && (
        <span className="mt-[2px] inline-block rounded bg-slate-900 px-[4px] py-px font-semibold text-white">
          {editing ? "남은 행 다시 적용" : "가져오기"}
        </span>
      )}
    </div>
  );
}
export function CsvRowRepairThumbnail() {
  return (
    <ThumbnailSequence
      rest={1}
      frames={[
        { screen: <RepairFrame step={0} />, target: [26, 37] },
        { screen: <RepairFrame step={1} />, target: [79, 38] },
        { screen: <RepairFrame step={2} />, target: [79, 55] },
        { screen: <RepairFrame step={3} />, target: [79, 72] },
        { screen: <RepairFrame step={4} />, target: [36, 92] },
        { screen: <RepairFrame step={5} /> },
      ]}
    />
  );
}
