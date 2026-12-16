import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const CARRIERS = ["SKT", "KT", "LG U+", "알뜰폰"] as const;

/**
 * Same flow as PhoneVerificationDemo: pick KT, type the number, 인증번호 받기 opens the code field
 * with its countdown, type the code and 확인.
 */
export function PhoneVerificationThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-phone-verification contents">
        <span className="absolute top-[3px] left-[12px] text-[7px] font-medium">통신사</span>
        {CARRIERS.map((name, index) => (
          <span
            key={name}
            style={{ left: 12 + index * 39 }}
            className="absolute top-[13px] grid h-[14px] w-[36px] place-items-center overflow-hidden rounded-[3px] border border-slate-300 text-[6.5px] whitespace-nowrap"
          >
            {name}
            {name === "KT" ? (
              <span className="thumb-anim thumb-phonever-kt absolute inset-0 grid place-items-center bg-slate-900 text-white opacity-0">
                KT
              </span>
            ) : null}
          </span>
        ))}
        <span className="absolute top-[32px] left-[12px] text-[7px] font-medium">휴대폰 번호</span>
        <span className="absolute top-[41px] left-[12px] h-[15px] w-[100px] rounded-[3px] border border-slate-300">
          <span className="thumb-anim thumb-phonever-phone absolute top-[3px] left-[5px] text-[7px] whitespace-nowrap opacity-0">
            010-1234-5678
          </span>
        </span>
        <span className="absolute top-[41px] left-[116px] grid h-[15px] w-[48px] place-items-center rounded-[3px] border border-slate-300 text-[6.5px] whitespace-nowrap">
          인증번호 받기
        </span>
        <span className="thumb-anim thumb-phonever-code absolute top-[62px] left-0 h-[30px] w-full opacity-0">
          <span className="absolute top-0 left-[12px] text-[7px] font-medium">인증번호</span>
          <span className="thumb-anim thumb-phonever-timer absolute top-[1px] left-[78px] text-[6px] whitespace-nowrap text-rose-700">
            남은 시간 2:58
          </span>
          <span className="absolute top-[9px] left-[12px] h-[15px] w-[100px] rounded-[3px] border border-slate-300">
            <span className="thumb-anim thumb-phonever-digits absolute top-[3px] left-[5px] text-[7px] tracking-[1px] opacity-0">
              123456
            </span>
          </span>
          <span className="absolute top-[9px] left-[116px] grid h-[15px] w-[48px] place-items-center rounded-[3px] bg-slate-900 text-[6.5px] text-white">
            확인
          </span>
        </span>
        <span className="thumb-anim thumb-phonever-done absolute top-[96px] left-[12px] text-[7px] font-medium whitespace-nowrap text-emerald-700 opacity-0">
          본인인증이 끝났어요
        </span>
        <ThumbCursor motion="thumb-phonever-cursor" />
      </div>
    </ThumbStage>
  );
}
