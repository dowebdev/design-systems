import type { CSSProperties, ReactNode } from "react";
import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

type State = "uploading" | "paused" | "failed" | "done";
type Segment = readonly [start: number, end: number, state: State];

// Percentages of one loop. The photo retry restarts at zero; resuming the PDF keeps its offset.
const FILES = [
  {
    name: "회의록.pdf",
    size: "1.2MB",
    motion: "thumb-upload-minutes",
    rest: 45,
    phases: [
      [0, 22.5, "uploading"],
      [22.5, 40, "paused"],
      [40, 67.5, "uploading"],
      [67.5, 100, "done"],
    ],
  },
  {
    name: "현장 사진.zip",
    size: "18MB",
    motion: "thumb-upload-photos",
    rest: 60,
    phases: [
      [0, 30, "uploading"],
      [30, 45, "failed"],
      [45, 95, "uploading"],
      [95, 100, "done"],
    ],
  },
  {
    name: "견적서.xlsx",
    size: "0.4MB",
    motion: "thumb-upload-quote",
    rest: 100,
    phases: [
      [0, 25, "uploading"],
      [25, 100, "done"],
    ],
  },
] as const satisfies readonly {
  name: string;
  size: string;
  motion: string;
  rest: number;
  phases: readonly Segment[];
}[];

const SUMMARY = [
  [0, 25, "3개 중 0개 완료"],
  [25, 30, "3개 중 1개 완료"],
  [30, 45, "3개 중 1개 완료 · 1개 실패"],
  [45, 67.5, "3개 중 1개 완료"],
  [67.5, 95, "3개 중 2개 완료"],
  [95, 100, "3개 중 3개 완료"],
] as const;

// Status labels switch at the boundary; their progress comes from the continuously animated row.
function Phase({ start, end, children }: { start: number; end: number; children: ReactNode }) {
  const stops = [
    ...(start > 0 ? [`0 0%`, `0 ${start}%`] : []),
    `1 ${start}%`,
    `1 ${end}%`,
    ...(end < 100 ? [`0 ${end}%`, "0 100%"] : []),
  ];
  return (
    <span
      className="thumb-anim absolute inset-0"
      style={{
        opacity: start <= 35 && 35 < end ? 1 : 0,
        animationName: "thumb-upload-phase",
        animationTimingFunction: `linear(${stops.join(", ")})`,
      }}
    >
      {children}
    </span>
  );
}
const labels = {
  uploading: "업로드 중",
  paused: "일시정지됨",
  failed: "! 실패 · 연결이 끊겼어요",
  done: "✓ 완료",
};
const controls = { uploading: "일시정지", paused: "이어서 전송", failed: "다시 시도", done: "" };
const colors = {
  uploading: "bg-blue-600",
  paused: "bg-amber-500",
  failed: "bg-rose-500",
  done: "bg-emerald-500",
};

export function UploadQueueThumbnail() {
  return (
    <ThumbStage>
      <div className="contents [--thumb-loop:16s]">
        <div className="absolute inset-x-[8px] top-[3px] text-[6px]">
          <div className="relative flex items-center justify-between">
            <b className="text-[7px]">파일 업로드</b>
            <span className="relative h-[9px] w-[25px] text-right">
              <Phase start={95} end={100}>
                처음부터
              </Phase>
            </span>
          </div>
          {FILES.map((file) => (
            <div
              key={file.name}
              className="thumb-anim mt-[2px] h-[24px]"
              style={
                {
                  animationName: file.motion,
                  animationTimingFunction: "linear",
                  "--thumb-upload-percent": file.rest,
                } as CSSProperties
              }
            >
              <div className="flex justify-between">
                <b>{file.name}</b>
                <span>{file.size}</span>
              </div>
              <div className="relative h-[17px]">
                {file.phases.map(([start, end, state]) => (
                  <Phase key={start} start={start} end={end}>
                    <span className="my-px block h-[3px] overflow-hidden rounded bg-slate-100">
                      <span
                        className={`block h-full origin-left rounded ${colors[state]}`}
                        style={{ transform: "scaleX(calc(var(--thumb-upload-percent) / 100))" }}
                      />
                    </span>
                    <span className="flex items-center justify-between">
                      <span>
                        {labels[state]}
                        {(state === "uploading" || state === "paused") && (
                          <span className="thumb-upload-percent ml-[2px] tabular-nums" />
                        )}
                      </span>
                      {state !== "done" && (
                        <span className="rounded border border-slate-300 px-[2px]">
                          {controls[state]}
                        </span>
                      )}
                    </span>
                  </Phase>
                ))}
              </div>
            </div>
          ))}
          <p className="mt-[3px] border-t border-slate-200 pt-[2px]">
            <span className="relative block h-[9px]">
              {SUMMARY.map(([start, end, label]) => (
                <Phase key={start} start={start} end={end}>
                  {label}
                </Phase>
              ))}
            </span>
          </p>
        </div>
        <ThumbCursor motion="[animation-name:thumb-upload-pointer]" />
      </div>
    </ThumbStage>
  );
}
