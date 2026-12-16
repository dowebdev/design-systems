import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same article as StairsDemo: the stepped lines with 목차 open the outline → 인왕산. */
export function StairsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-stairs contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 text-[10px]">
          <p className="flex h-[31px] items-center border-b border-slate-100 justify-between px-[9px]">
            <b className="text-[12px]">주말 산책 코스</b>
            <span className="flex items-center gap-[3px]">
              <svg
                viewBox="0 0 24 24"
                strokeLinecap="round"
                className="size-[23px] stroke-slate-800 stroke-2"
              >
                <path d="M4 6h10M8 12h10M12 18h8" />
              </svg>
              목차
            </span>
          </p>
          <div className="grid px-[9px] py-[7px] text-slate-600">
            <p
              className="thumb-anim thumb-stairs-intro col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              엇갈린 가로줄 아이콘은 뜻이 덜 알려져 있어 글자를 함께 둬요
            </p>
            <p className="thumb-anim thumb-stairs-done col-start-1 row-start-1">
              <span>인왕산</span> 부분으로 이동했어요
            </p>
          </div>
          <div
            className="thumb-anim thumb-stairs-menu absolute top-[32px] right-[7px] grid w-[88px] rounded-[7px] bg-white p-[3px] shadow-lg ring-1 ring-slate-200"
            style={{ opacity: 0 }}
          >
            <span className="px-[5px] py-[2.5px]">서울숲</span>
            <span className="px-[5px] py-[2.5px]">한강공원</span>
            <span className="rounded bg-slate-100 px-[5px] py-[2.5px]">인왕산</span>
          </div>
        </div>
        <ThumbCursor motion="thumb-stairs-cursor" />
      </div>
    </ThumbStage>
  );
}
