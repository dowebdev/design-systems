import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";
const names = ["연남", "성수", "망원", "합정"];
const rows = [
  [4, 6, 8],
  [3, 5, 7],
  [2, 4, 6],
  [1, 3, 5],
];
function Screen({ step }: { step: number }) {
  const preview = step === 2;
  return (
    <div className="absolute inset-x-[8px] top-[3px] space-y-[2px] rounded-md border border-slate-200 px-[5px] py-[3px] text-[6px]">
      <header className="flex items-center justify-between">
        <b className="text-[7px]">매장별 입고 수량</b>
        <span className="rounded border px-[2px] py-px">예시 붙여넣기</span>
      </header>
      <table className="w-full table-fixed border-collapse text-center text-[6px] leading-[9px]">
        <thead className="bg-slate-100">
          <tr>
            {["매장", "월", "화", "수"].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              <th>{names[r]}</th>
              {row.map((n, c) => {
                const inRange = r >= 1 && c >= 1;
                const anchor = step === 0 ? r === 0 && c === 0 : r === 1 && c === 1;
                return (
                  <td
                    key={c}
                    className={`border border-slate-200 ${preview && inRange ? "bg-blue-100 font-bold" : ""} ${anchor ? "ring-1 ring-inset ring-blue-600" : ""}`}
                  >
                    {inRange && (preview || step === 3) ? 12 + 4 * (r - 1) + 2 * (c - 1) : n}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="rounded border border-slate-300 px-[2px] text-slate-500">
        클립보드 값 붙여넣기
      </p>
      <p>
        {step === 2
          ? "6칸 미리보기"
          : step === 3
            ? "6칸 적용"
            : step === 4
              ? "이전 수량을 복원했습니다."
              : "시작 셀을 선택하고 붙여넣으세요."}
      </p>
      {preview ? (
        <div className="flex justify-end gap-[4px]">
          <span>취소</span>
          <b className="rounded bg-blue-700 px-[3px] text-white">적용</b>
        </div>
      ) : (
        step === 3 && <span className="inline-block rounded border px-[2px]">되돌리기</span>
      )}
    </div>
  );
}
export function PasteCellRangeThumbnail() {
  return (
    <ThumbnailSequence
      rest={2}
      frames={[
        { screen: <Screen step={0} />, target: [107, 46] },
        { screen: <Screen step={1} />, target: [140, 12] },
        { screen: <Screen step={2} />, target: [153, 96] },
        { screen: <Screen step={3} />, target: [26, 97] },
        { screen: <Screen step={4} /> },
      ]}
    />
  );
}
