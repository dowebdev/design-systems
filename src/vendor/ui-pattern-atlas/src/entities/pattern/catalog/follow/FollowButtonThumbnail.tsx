import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same account as FollowButtonDemo: 팔로우 → 팔로잉, then pressed again to undo. */
export function FollowButtonThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-follow contents">
        <div className="absolute top-[22px] left-[10px] h-[66px] w-[156px] rounded-[8px] border border-slate-200">
          <span className="absolute top-[10px] left-[9px] grid size-[26px] place-items-center rounded-full bg-amber-100 text-[10px] font-semibold text-amber-900">
            동
          </span>
          <p className="absolute top-[11px] left-[42px] text-[9px] font-semibold">동네가게</p>
          <p className="thumb-anim thumb-xfw-before absolute top-[24px] left-[42px] text-[7.5px] text-slate-600 opacity-0">
            팔로워 128명
          </p>
          <p className="thumb-anim thumb-xfw-after absolute top-[24px] left-[42px] text-[7.5px] text-slate-600">
            팔로워 129명
          </p>
          <span className="thumb-anim thumb-xfw-before absolute top-[14px] left-[102px] w-[44px] rounded-full border border-blue-600 bg-blue-600 text-center text-[8px] leading-[16px] font-semibold text-white opacity-0">
            팔로우
          </span>
          <span className="thumb-anim thumb-xfw-after absolute top-[14px] left-[102px] w-[44px] rounded-full border border-slate-300 bg-white text-center text-[8px] leading-[16px] font-semibold text-slate-700">
            팔로잉
          </span>
          <p className="thumb-anim thumb-xfw-after absolute top-[46px] left-[9px] text-[8px] text-slate-600">
            피드에 새 글이 모여요
          </p>
        </div>
        <ThumbCursor motion="thumb-xfw-cursor" />
      </div>
    </ThumbStage>
  );
}
