import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";
function Screen({ step }: { step: number }) {
  const open = step >= 1 && step <= 4;
  const binding = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ + K" : "Ctrl + K";
  return (
    <div className="absolute inset-x-[10px] top-[6px] rounded-lg border border-slate-200 p-[6px] text-[6px]">
      {open ? (
        <>
          <div className="flex justify-between">
            <b className="text-[8px]">단축키 안내</b>
            <span>닫기</span>
          </div>
          {[
            ["빠른 검색", binding],
            ["새 문서 만들기", "N"],
            ["단축키 안내 열기", "?"],
          ].map(([label, key]) => (
            <div
              key={label}
              className="flex h-[12px] items-center justify-between border-b border-slate-100"
            >
              <span>{label}</span>
              <kbd>{key}</kbd>
            </div>
          ))}
          {step === 1 ? (
            <span className="mt-[4px] inline-block rounded border px-[3px] py-px">
              빠른 검색 단축키 변경
            </span>
          ) : (
            <div className="mt-[3px] space-y-[2px]">
              <p>
                새 키 조합{" "}
                <b className="rounded border border-blue-500 px-[3px]">
                  {step === 2 ? "키 조합을 누르세요" : step === 3 ? "N" : "J"}
                </b>
              </p>
              {step === 3 && <p className="text-amber-800">이미 사용 중 · 새 문서 만들기</p>}
              <span
                className={`inline-block rounded bg-slate-900 px-[3px] text-white ${step !== 4 ? "opacity-40" : ""}`}
              >
                저장
              </span>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <b>내 문서</b>
            <span className="rounded border px-[3px]">? 단축키 보기</span>
          </div>
          <span className="mt-[3px] inline-block rounded border px-[3px]">
            빠른 검색 {step >= 5 ? "J" : binding}
          </span>
          {step === 6 && (
            <div className="mt-[3px]">
              빠른 검색 <span className="block h-[11px] rounded border border-blue-500" />
            </div>
          )}
          <p className="mt-[4px]">주간 회의록</p>
          <p>디자인 검토</p>
        </>
      )}
    </div>
  );
}
export function KeyboardShortcutsModalThumbnail() {
  return (
    <ThumbnailSequence
      rest={3}
      frames={[
        { screen: <Screen step={0} />, target: [136, 17] },
        { screen: <Screen step={1} />, target: [47, 71] },
        { screen: <Screen step={2} /> },
        { screen: <Screen step={3} /> },
        { screen: <Screen step={4} />, target: [23, 81] },
        { screen: <Screen step={5} /> },
        { screen: <Screen step={6} /> },
      ]}
    />
  );
}
