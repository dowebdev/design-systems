import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";
const control = "rounded border border-slate-300 px-[3px] py-[1px]";
function Screen({ step }: { step: number }) {
  const recipient = [2, 5, 8].includes(step),
    edit = step >= 4,
    expired = step >= 7,
    created = step > 0;
  return (
    <div className="absolute inset-x-[8px] top-[8px] space-y-[5px] rounded-lg border border-slate-200 p-[6px] text-[6px]">
      <div className="flex items-center justify-between">
        <b className="text-[8px]">봄 전시 기획안</b>
        {recipient && <span className={control}>관리 화면</span>}
      </div>
      {recipient ? (
        expired ? (
          <p className="rounded bg-amber-50 p-[3px]">만료되었거나 사용할 수 없는 링크입니다.</p>
        ) : (
          <>
            <b className="block text-blue-800">{edit ? "편집 가능" : "보기만 가능"}</b>
            <p
              className={
                edit
                  ? "h-[19px] rounded border border-blue-400 p-[2px]"
                  : "rounded bg-slate-50 p-[3px]"
              }
            >
              전시 준비 중
            </p>
            {edit && (
              <span className="rounded bg-blue-700 px-[3px] text-white opacity-40">저장</span>
            )}
          </>
        )
      ) : (
        <>
          <div className="flex gap-[7px]">
            <div>
              링크 권한<p className={control}>{edit ? "편집 가능" : "보기만 가능"}</p>
            </div>
            <div>
              만료까지<p className={control}>1일</p>
            </div>
          </div>
          {created && (
            <div className="flex items-center gap-[3px]">
              <input
                aria-hidden="true"
                tabIndex={-1}
                readOnly
                value={window.location.origin + "/patterns/share-link-settings?shared="}
                className="pointer-events-none min-w-0 flex-1 rounded border border-slate-200 px-[2px]"
              />
              <span className="text-blue-800 underline">새 탭에서 열기</span>
            </div>
          )}
          <div className="flex gap-[4px]">
            {created && <span className={control}>받는 사람으로 열기</span>}
            <span
              className={
                created && !expired ? control : "rounded bg-blue-700 px-[3px] py-[1px] text-white"
              }
            >
              {!created ? "링크 만들기" : expired ? "새 링크 만들기" : "지금 만료"}
            </span>
          </div>
          {expired && <p>만료되었거나 사용할 수 없는 링크입니다.</p>}
        </>
      )}
    </div>
  );
}
export function ShareLinkSettingsThumbnail() {
  return (
    <ThumbnailSequence
      rest={4}
      frames={[
        { screen: <Screen step={0} />, target: [31, 62] },
        { screen: <Screen step={1} />, target: [42, 76] },
        { screen: <Screen step={2} />, target: [145, 20] },
        { screen: <Screen step={3} />, target: [33, 48] },
        { screen: <Screen step={4} />, target: [42, 76] },
        { screen: <Screen step={5} />, target: [145, 20] },
        { screen: <Screen step={6} />, target: [82, 76] },
        { screen: <Screen step={7} />, target: [42, 76] },
        { screen: <Screen step={8} /> },
      ]}
    />
  );
}
