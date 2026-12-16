import { ThumbnailSequence } from "@/entities/pattern/catalog/ThumbnailSequence";

function Screen({
  menu = false,
  final = false,
  sent = false,
}: {
  readonly menu?: boolean;
  readonly final?: boolean;
  readonly sent?: boolean;
}) {
  const filename = final ? "견적-확정.pdf" : "견적-초안.pdf";
  return (
    <div className="absolute inset-x-[8px] top-[3px] text-[7px]">
      <p className="text-[5.5px] text-indigo-700 underline">내 PDF 선택</p>
      <div className="flex h-[15px] items-center justify-between">
        <b>첨부 문서</b>
        <span className="rounded border border-slate-300 px-[4px]">{filename} ▾</span>
      </div>
      {menu && (
        <div className="absolute top-[22px] right-0 z-10 rounded border border-slate-300 bg-white p-[3px]">
          <p>견적-초안.pdf</p>
          <p className="bg-indigo-100">견적-확정.pdf</p>
        </div>
      )}
      <div className="mt-[4px] rounded bg-slate-100 p-[4px]">
        <p className="text-[6px]">첫 페이지</p>
        <div className="mt-[2px] rounded border border-slate-200 bg-white px-[6px] py-[3px]">
          <b>제작 견적서</b>
          <p>{final ? "확정" : "초안"}</p>
          <p className="border-t border-slate-100 text-right">
            {final ? "108,000원" : "120,000원"}
          </p>
        </div>
      </div>
      <div className="mt-[4px] flex items-center justify-between">
        <span className="text-[6px]">{sent && "견적-확정.pdf 전송 완료"}</span>
        <span className="rounded bg-indigo-700 px-[4px] py-[2px] text-white">보내기</span>
      </div>
    </div>
  );
}
export function AttachmentPreviewThumbnail() {
  return (
    <ThumbnailSequence
      rest={2}
      frames={[
        { screen: <Screen />, target: [142, 15] },
        { screen: <Screen menu />, target: [140, 40] },
        { screen: <Screen final />, target: [152, 94] },
        { screen: <Screen final sent /> },
      ]}
    />
  );
}
