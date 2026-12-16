import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same card as WelcomeBackDemo: what changed, then 이어 보기 picks up 강의 3 at 4:12. */
export function WelcomeBackThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-welcome-back contents">
        <span className="thumb-anim thumb-welcome-card absolute top-[6px] left-[18px] h-[100px] w-[140px] rounded-[6px] border border-slate-200 p-[7px]">
          <span className="block text-[8px] font-semibold">다시 오셨네요, 김하늘 님</span>
          <span className="block text-[5.5px] text-slate-500">지난 방문 뒤로 달라진 점이에요</span>
          <span className="mt-[4px] block text-[6px] leading-[9px] text-slate-700">
            <span className="block">· 새 강의 2개가 올라왔어요</span>
            <span className="block">· 남긴 질문에 답변이 달렸어요</span>
          </span>
          <span className="mt-[4px] block rounded-[3px] bg-slate-50 px-[5px] py-[3px]">
            <span className="block text-[6.5px] font-medium">강의 3. 색과 대비</span>
            <span className="block text-[5.5px] text-slate-500">4:12부터</span>
          </span>
          <span className="mt-[5px] flex gap-[4px]">
            <span className="grid h-[14px] flex-1 place-items-center rounded-[3px] bg-indigo-600 text-[6.5px] font-medium text-white">
              이어 보기
            </span>
            <span className="grid h-[14px] w-[28px] place-items-center text-[6.5px] text-slate-600">
              닫기
            </span>
          </span>
        </span>
        <span className="thumb-anim thumb-welcome-play absolute top-[30px] left-[18px] w-[140px] rounded-[6px] bg-slate-900 p-[8px] text-white opacity-0">
          <span className="block text-[7px] font-medium">강의 3. 색과 대비</span>
          <span className="block text-[6px] text-slate-300">4:12부터 재생 중</span>
          <span className="mt-[5px] block h-[2px] rounded-full bg-slate-700">
            <span className="block h-[2px] w-1/3 rounded-full bg-white" />
          </span>
        </span>
        <ThumbCursor motion="thumb-welcome-cursor" />
      </div>
    </ThumbStage>
  );
}
