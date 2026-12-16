import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const DAYS = [
  { label: "1일", reward: "10P" },
  { label: "2일", reward: "10P" },
  { label: "3일", reward: "20P" },
  { label: "4일", reward: "10P" },
  { label: "5일", reward: "10P" },
  { label: "6일", reward: "20P" },
  { label: "7일", reward: "100P" },
] as const;

/** Same board as AttendanceCheckDemo: 출석하기 stamps day 3 and pays 20P. */
export function AttendanceCheckThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-attendance-check contents">
        <span className="absolute top-[8px] left-[10px] text-[8px] font-semibold">출석 체크</span>
        <span className="absolute top-[9px] right-[10px] text-[6.5px] text-slate-500">
          <span className="thumb-anim thumb-attend-two">2일째 출석</span>
          <span className="thumb-anim thumb-attend-three absolute top-0 right-0 whitespace-nowrap opacity-0">
            3일째 출석
          </span>
        </span>
        {DAYS.map((day, index) => (
          <span
            key={day.label}
            style={{ left: 10 + index * 22.5 }}
            className={`absolute top-[24px] flex h-[42px] w-[20.5px] flex-col items-center justify-between rounded-[4px] py-[3px] text-[5.5px] ${index === 6 ? "bg-amber-50" : "bg-slate-50"} ${index === 2 ? "ring-1 ring-blue-600" : ""}`}
          >
            <span className="text-slate-500">{day.label}</span>
            <span
              className={`relative grid size-[12px] place-items-center rounded-full text-[6px] ${index < 2 ? "bg-blue-600 text-white" : "border border-dashed border-slate-300"}`}
            >
              {index < 2 ? "✓" : ""}
              {index === 2 ? (
                <span className="thumb-anim thumb-attend-stamp absolute inset-[-1px] grid place-items-center rounded-full bg-blue-600 text-white opacity-0">
                  ✓
                </span>
              ) : null}
            </span>
            <span className={index === 6 ? "font-semibold text-amber-700" : ""}>{day.reward}</span>
          </span>
        ))}
        <span className="absolute top-[74px] left-[10px] h-[17px] w-[156px] overflow-hidden rounded-[4px] bg-blue-600 text-[7px] font-medium text-white">
          <span className="absolute inset-0 grid place-items-center">출석하기</span>
          <span className="thumb-anim thumb-attend-done absolute inset-0 grid place-items-center bg-slate-100 text-slate-500 opacity-0">
            내일 또 만나요
          </span>
        </span>
        <span className="thumb-anim thumb-attend-done absolute top-[96px] left-0 w-full text-center text-[7px] font-medium text-blue-700 opacity-0">
          20P를 받았어요
        </span>
        <ThumbCursor motion="thumb-attend-cursor" />
      </div>
    </ThumbStage>
  );
}
