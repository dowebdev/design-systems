import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the Instagram Reels familiar layout in JakobsLawDemo: right-rail like + vertical next. */
export function JakobsLawThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-jakobs-law contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">인스타그램 릴스</span>
          <span>세로 넘기기</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] bg-linear-to-br from-fuchsia-950 via-slate-900 to-slate-950 text-white">
          <div className="thumb-anim thumb-dk-jakobs-law-v1 absolute inset-0 p-[7px] pr-[36px]">
            <span className="inline-block rounded-full bg-white/15 px-[4px] py-[1px] text-[4.5px] text-slate-200">
              1 / 2
            </span>
            <b className="mt-[26px] block text-[6.5px] leading-tight">30초 파스타 레시피</b>
          </div>
          <div
            className="thumb-anim thumb-dk-jakobs-law-v2 absolute inset-0 p-[7px] pr-[36px]"
            style={{ opacity: 0 }}
          >
            <span className="inline-block rounded-full bg-white/15 px-[4px] py-[1px] text-[4.5px] text-slate-200">
              2 / 2
            </span>
            <b className="mt-[26px] block text-[6.5px] leading-tight">퇴근길 서울 노을</b>
          </div>
          <span className="absolute bottom-[6px] left-[6px] grid h-[14px] w-[42px] place-items-center rounded-[5px] bg-white/15 text-[5px] font-semibold">
            다음 릴스
          </span>
          <div className="absolute top-[24px] right-[6px] flex flex-col gap-[4px]">
            <span className="relative grid h-[18px] w-[22px] place-items-center rounded-[5px] bg-white/15 text-[4.5px] font-semibold">
              <span
                className="thumb-anim thumb-dk-jakobs-law-like-on absolute inset-0 rounded-[5px] bg-rose-500"
                style={{ opacity: 0 }}
              />
              <span className="relative">좋아요</span>
            </span>
            <span className="grid h-[18px] w-[22px] place-items-center rounded-[5px] bg-white/15 text-[4.5px] font-semibold">
              댓글
            </span>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-jakobs-law-cursor" />
      </div>
    </ThumbStage>
  );
}
