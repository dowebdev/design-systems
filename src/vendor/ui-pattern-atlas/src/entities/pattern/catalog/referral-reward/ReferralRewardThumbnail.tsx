import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same card as ReferralRewardDemo: 복사 copies the code, two of three friends have joined. */
export function ReferralRewardThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-referral-reward contents">
        <span className="absolute top-[7px] left-[12px] text-[8px] font-semibold">
          친구 초대하고 5,000P 받기
        </span>
        <span className="absolute top-[21px] left-[12px] flex h-[22px] w-[152px] items-center gap-[5px] rounded-[4px] bg-slate-50 px-[5px]">
          <span className="text-[5.5px] whitespace-nowrap text-slate-500">내 초대 코드</span>
          <span className="flex-1 font-mono text-[9px] font-semibold tracking-wider">SEOUL24</span>
          <span className="relative grid h-[15px] w-[34px] place-items-center rounded-[3px] border border-slate-300 bg-white text-[6.5px]">
            <span className="thumb-anim thumb-refer-copy">복사</span>
            <span className="thumb-anim thumb-refer-copied absolute inset-0 grid place-items-center whitespace-nowrap text-violet-700 opacity-0">
              복사했어요
            </span>
          </span>
        </span>
        <span className="absolute top-[50px] left-[12px] text-[6.5px] text-slate-700">
          초대한 친구 2/3명
        </span>
        <span className="absolute top-[61px] left-[12px] flex w-[152px] gap-[3px]">
          {[0, 1, 2].map((index) => (
            <span
              key={index}
              className={`h-[4px] flex-1 rounded-full ${index < 2 ? "bg-violet-600" : "bg-slate-200"}`}
            />
          ))}
        </span>
        <span className="absolute top-[69px] left-[12px] text-[6.5px] font-medium text-violet-700">
          1명 더 초대하면 5,000P를 받아요
        </span>
        <span className="absolute top-[86px] left-[12px] grid h-[17px] w-[152px] place-items-center rounded-[4px] bg-violet-600 text-[7px] font-medium text-white">
          초대 링크 공유
        </span>
        <ThumbCursor motion="thumb-refer-cursor" />
      </div>
    </ThumbStage>
  );
}
