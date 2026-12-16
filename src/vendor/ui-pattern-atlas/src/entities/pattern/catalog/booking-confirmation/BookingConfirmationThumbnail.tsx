import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const DETAILS = [
  ["숙소", "성수 한옥 스테이"],
  ["체크인", "12월 20일 (일) 15:00"],
  ["체크아웃", "12월 22일 (화) 11:00"],
  ["인원", "성인 2"],
] as const;

/** Same card as BookingConfirmationDemo: 복사 copies the number, then 캘린더에 추가. */
export function BookingConfirmationThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-booking-confirmation contents">
        <span className="absolute top-[4px] left-[14px] text-[8.5px] font-semibold">
          예약이 확정됐어요
        </span>
        <span className="absolute top-[17px] left-[14px] flex h-[20px] w-[148px] items-center justify-between rounded-[4px] bg-slate-50 px-[5px]">
          <span className="leading-[8px]">
            <span className="block text-[5px] text-slate-500">예약 번호</span>
            <span className="block font-mono text-[8px] font-semibold tracking-wider">HS-4827</span>
          </span>
          <span className="relative grid h-[13px] w-[32px] place-items-center rounded-[3px] border border-slate-300 bg-white text-[6px]">
            <span className="thumb-anim thumb-bookok-copy">복사</span>
            <span className="thumb-anim thumb-bookok-copied absolute inset-0 grid place-items-center whitespace-nowrap opacity-0">
              복사했어요
            </span>
          </span>
        </span>
        <span className="absolute top-[41px] left-[14px] grid grid-cols-[30px_1fr] gap-y-[2px] text-[6px] leading-[7px]">
          {DETAILS.map(([label, value]) => (
            <span key={label} className="contents">
              <span className="text-slate-500">{label}</span>
              <span className="whitespace-nowrap">{value}</span>
            </span>
          ))}
        </span>
        <span className="absolute top-[77px] left-[14px] text-[6px] text-emerald-700">
          12월 17일까지 무료 취소
        </span>
        <span className="absolute top-[86px] left-[14px] grid h-[14px] w-[148px] place-items-center rounded-[4px] border border-slate-300 text-[6.5px] font-medium">
          캘린더에 추가
        </span>
        <span className="thumb-anim thumb-bookok-saved absolute top-[102px] left-0 w-[176px] text-center text-[5.5px] text-slate-600 opacity-0">
          캘린더 파일을 내려받았어요
        </span>
        <ThumbCursor motion="thumb-bookok-cursor" />
      </div>
    </ThumbStage>
  );
}
