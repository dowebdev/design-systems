import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same post as MeatballsDemo: ⋯ → 링크 복사 → 링크를 복사했어요. */
export function MeatballsThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-meatballs contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 px-[9px] py-[6px] text-[10px]">
          <p className="flex items-center justify-between text-[8.5px] text-slate-600">
            <span>
              <b className="text-slate-900">서연</b> · 2시간 전
            </span>
            <svg viewBox="0 0 24 24" className="size-[23px] fill-slate-700">
              <circle cx="5" cy="12" r="2" />
              <circle cx="12" cy="12" r="2" />
              <circle cx="19" cy="12" r="2" />
            </svg>
          </p>
          <p className="text-[8px]">이번 주말 서울숲에서 플리마켓 열려요</p>
          <span className="mt-[4px] block h-[35px] rounded-md bg-gradient-to-br from-emerald-100 to-sky-200" />
          <p className="thumb-anim thumb-meat-msg mt-[3px] text-[8.5px] text-slate-600">
            링크를 복사했어요
          </p>
          <div
            className="thumb-anim thumb-meat-menu absolute top-[28px] right-[8px] grid w-[76px] rounded-[7px] bg-white p-[3px] shadow-lg ring-1 ring-slate-200"
            style={{ opacity: 0 }}
          >
            <span className="rounded bg-slate-100 px-[5px] py-[2.5px]">링크 복사</span>
            <span className="px-[5px] py-[2.5px]">알림 끄기</span>
            <span className="px-[5px] py-[2.5px]">신고하기</span>
          </div>
        </div>
        <ThumbCursor motion="thumb-meat-cursor" />
      </div>
    </ThumbStage>
  );
}
