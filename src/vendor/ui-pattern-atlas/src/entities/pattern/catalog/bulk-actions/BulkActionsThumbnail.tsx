import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";
const files = [
  ["영수증_3월.pdf", "1.2MB"],
  ["영수증_4월.pdf", "980KB"],
  ["계약서.pdf", "3.4MB"],
  ["견적서.xlsx", "64KB"],
];
function Screen({ step }: { step: number }) {
  const rows = step === 2 ? files.slice(2, 3) : step === 3 ? [] : files;
  return (
    <div className="absolute inset-x-[10px] top-[6px] rounded-lg border border-slate-200 p-[5px] text-[6.5px]">
      {rows.length > 0 && <p className="h-[12px]">{step === 1 ? "☑" : "□"} 전체 선택</p>}
      {step === 1 && (
        <div className="flex h-[13px] items-center justify-between rounded bg-slate-900 px-[3px] text-white">
          <b>4개 선택</b>
          <span>보관</span>
          <span>삭제</span>
          <span>선택 해제</span>
        </div>
      )}
      {rows.map(([name, detail]) => (
        <div key={name} className="flex h-[14px] items-center gap-[4px] border-b border-slate-100">
          <span>{step === 1 ? "☑" : "□"}</span>
          <span>{name}</span>
          <span className="ml-auto text-slate-500">{detail}</span>
        </div>
      ))}
      {step === 2 && (
        <div className="flex h-[16px] items-center justify-between text-amber-800">
          <span>연결이 끊겼습니다</span>
          <b>다시 시도</b>
        </div>
      )}
      {(step === 2 || step === 3) && (
        <div className="mt-[3px] flex justify-between rounded bg-slate-800 p-[3px] text-white">
          <span>{step === 2 ? "3개 보관 · 1개 실패" : "파일 4개를 보관했어요"}</span>
          <span>되돌리기</span>
        </div>
      )}
    </div>
  );
}
export function BulkActionsThumbnail() {
  return (
    <ThumbnailSequence
      rest={2}
      frames={[
        { screen: <Screen step={0} />, target: [21, 17] },
        { screen: <Screen step={1} />, target: [73, 29] },
        { screen: <Screen step={2} />, target: [145, 46] },
        { screen: <Screen step={3} />, target: [145, 19] },
        { screen: <Screen step={4} /> },
      ]}
    />
  );
}
