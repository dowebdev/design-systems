import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Kebab() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] fill-slate-700">
      <circle cx="12" cy="5" r="2" />
      <circle cx="12" cy="12" r="2" />
      <circle cx="12" cy="19" r="2" />
    </svg>
  );
}

/** Same files as KebabDemo: ⋮ on 회의록.pdf → 삭제 → the row goes. */
export function KebabThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-kebab contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 px-[9px] py-[6px] text-[10px]">
          <p className="text-[12px] font-bold">내 파일</p>
          <div className="relative mt-[1px]">
            <p
              className="thumb-anim thumb-keb-row0 flex h-[22px] items-center justify-between border-b border-slate-100"
              style={{ opacity: 0 }}
            >
              회의록.pdf <Kebab />
            </p>
            <div className="thumb-anim thumb-keb-rest" style={{ transform: "translateY(-22px)" }}>
              {["예산표.xlsx", "사진.png"].map((file) => (
                <p
                  key={file}
                  className="flex h-[22px] items-center justify-between border-b border-slate-100"
                >
                  {file} <Kebab />
                </p>
              ))}
            </div>
            <div
              className="thumb-anim thumb-keb-menu absolute top-[20px] right-0 grid w-[76px] rounded-[7px] bg-white p-[3px] shadow-lg ring-1 ring-slate-200"
              style={{ opacity: 0 }}
            >
              <span className="px-[5px] py-[2.5px]">이름 바꾸기</span>
              <span className="rounded bg-slate-100 px-[5px] py-[2.5px] text-rose-600">삭제</span>
            </div>
          </div>
          <p className="thumb-anim thumb-keb-msg absolute bottom-[6px] left-[9px] text-[8.5px] text-slate-600">
            삭제했어요: 회의록.pdf
          </p>
        </div>
        <ThumbCursor motion="thumb-keb-cursor" />
      </div>
    </ThumbStage>
  );
}
