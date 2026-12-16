import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";
function Screen({ step }: { step: number }) {
  const first = step < 2;
  const term = (active: boolean) => (
    <mark className={active ? "rounded-sm bg-amber-400 font-bold" : "bg-yellow-100"}>납기</mark>
  );
  return (
    <div className="absolute inset-x-[6px] top-[5px] space-y-[3px] rounded-md border border-slate-200 bg-slate-50 p-[5px] text-[6.5px]">
      <b className="text-[8px]">공급 견적서</b>
      <div className="flex items-center gap-[3px]">
        <span className="flex-1 rounded border border-slate-300 bg-white px-[3px] py-px">
          {step ? "납기" : "문서 안에서 찾기"}
        </span>
        {step > 0 && <span>{step}/3</span>}
        <span className="rounded border px-[2px]">이전</span>
        <span className="rounded border px-[2px]">다음</span>
      </div>
      <div className="h-[51px] space-y-[2px] rounded border border-slate-200 bg-white p-[3px]">
        <p className="text-slate-500">{first ? 1 : 2} / 3쪽</p>
        <b>{first ? "공급 조건" : "변경 절차"}</b>
        <p>
          {first ? (
            <>{step ? term(true) : "납기"}는 발주 후 7일입니다.</>
          ) : (
            <>
              {term(step === 2)} 변경은 서면으로 요청합니다. 최종 {term(step === 3)}는 양측이
              확인합니다.
            </>
          )}
        </p>
      </div>
      <div className="flex justify-center gap-[5px]">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={n === (first ? 1 : 2) ? "rounded bg-slate-800 px-[2px] text-white" : ""}
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
export function FindInDocumentThumbnail() {
  return (
    <ThumbnailSequence
      rest={2}
      frames={[
        { screen: <Screen step={0} />, target: [32, 31] },
        { screen: <Screen step={1} />, target: [154, 31] },
        { screen: <Screen step={2} />, target: [154, 31] },
        { screen: <Screen step={3} /> },
      ]}
    />
  );
}
