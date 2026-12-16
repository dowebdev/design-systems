import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Menu({
  left,
  items,
  motion,
}: {
  readonly left: number;
  readonly items: readonly string[];
  readonly motion: string;
}) {
  return (
    <span
      className={`thumb-anim ${motion} absolute top-[22px] w-[64px] rounded-[4px] border border-slate-200 bg-white py-[2px] opacity-0 shadow-md`}
      style={{ left }}
    >
      {items.map((item) => (
        <span
          key={item}
          className={`block px-[6px] text-[7px] leading-[13px] whitespace-nowrap ${
            item === "복사" ? "thumb-anim thumb-menubar-copy" : ""
          }`}
        >
          {item}
        </span>
      ))}
    </span>
  );
}

/** Same editor as MenubarDemo: open 파일, point at 편집 to switch menus, then pick 복사. */
export function MenubarThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-menubar contents">
        <span className="absolute inset-0 bg-slate-50" />
        <span className="absolute top-0 left-0 h-[18px] w-full border-b border-slate-200 bg-white" />
        <span className="thumb-anim thumb-menubar-file absolute top-[3px] left-[4px] rounded-[3px] px-[5px] text-[7.5px] leading-[12px]">
          파일
        </span>
        <span className="thumb-anim thumb-menubar-edit absolute top-[3px] left-[30px] rounded-[3px] px-[5px] text-[7.5px] leading-[12px]">
          편집
        </span>
        <span className="absolute top-[3px] left-[56px] px-[5px] text-[7.5px] leading-[12px]">
          보기
        </span>
        <span className="absolute top-[30px] left-[14px] text-[8px] text-slate-800">
          주간 회의록
        </span>
        <span className="absolute top-[44px] left-[14px] text-[6.5px] text-slate-500">
          배율 100%
        </span>
        <span className="thumb-anim thumb-menubar-status absolute top-[56px] left-[14px] text-[7px] text-blue-700 opacity-0">
          복사했어요
        </span>
        <Menu left={4} items={["새 문서", "저장"]} motion="thumb-menubar-filemenu" />
        <Menu left={30} items={["실행 취소", "복사", "붙여넣기"]} motion="thumb-menubar-editmenu" />
        <ThumbCursor motion="thumb-menubar-cursor" />
      </div>
    </ThumbStage>
  );
}
