import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const box = "absolute top-[26px] left-[10px] h-[20px] w-[134px] rounded-[5px] border";
const typed = "absolute top-[26px] left-[16px] text-[8.5px] leading-[20px] whitespace-nowrap";
const hint = "absolute top-[50px] left-[10px] text-[7.5px] whitespace-nowrap";

/** Same nickname as MaxLengthFieldDemo: typing stops at eight characters. */
export function MaxLengthFieldThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-max-length contents">
        <div className="absolute top-[18px] left-[10px] h-[74px] w-[156px] rounded-[8px] border border-slate-200">
          <p className="absolute top-[9px] left-[10px] text-[8.5px] font-medium">닉네임</p>
          <span className={`${box} border-slate-300`} />
          <span className={`thumb-anim thumb-yml-focus ${box} border-blue-600 opacity-0`} />
          <span className={`thumb-anim thumb-yml-empty ${typed} text-slate-500 opacity-0`}>
            예: 동네가게단골손님
          </span>
          <span className={`thumb-anim thumb-yml-some ${typed} opacity-0`}>동네가게</span>
          <span className={`thumb-anim thumb-yml-full ${typed}`}>동네가게단골손님</span>
          <p className={`thumb-anim thumb-yml-hint ${hint} text-slate-600 opacity-0`}>
            8자까지 쓸 수 있어요
          </p>
          <p className={`thumb-anim thumb-yml-full ${hint} font-semibold`}>8자를 모두 썼어요</p>
        </div>
        <ThumbCursor motion="thumb-yml-cursor" />
      </div>
    </ThumbStage>
  );
}
