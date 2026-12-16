import type { CSSProperties, ReactNode } from "react";
import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

interface Frame {
  readonly screen: ReactNode;
  readonly target?: readonly [number, number];
}
/** Each frame holds for the same time. The pointer lands on the control that advances it. */
export function ThumbnailSequence({
  frames,
  rest,
}: {
  readonly frames: readonly Frame[];
  readonly rest: number;
}) {
  return (
    <ThumbStage>
      {frames.map(({ screen, target }, index) => {
        const style = {
          "--thumb-loop": `${frames.length * 1.55}s`,
          animationDelay: `${(index - frames.length) * 1.55}s`,
          animationName: `thumb-sequence-${frames.length}`,
          animationTimingFunction: "steps(1,end)",
        } as CSSProperties;
        return (
          <div
            key={index}
            style={style}
            className={`thumb-anim absolute inset-0 ${index === rest ? "" : "opacity-0"}`}
          >
            {screen}
            {target && (
              <div className="absolute" style={{ left: target[0], top: target[1] }}>
                <ThumbCursor motion="thumb-sequence-pointer" />
              </div>
            )}
          </div>
        );
      })}
    </ThumbStage>
  );
}

export function MiniTable({
  headers,
  rows,
}: {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
}) {
  return (
    <table className="w-full border-separate border-spacing-0 whitespace-nowrap text-left text-[6.5px] leading-[1.4] tabular-nums">
      <thead className="bg-slate-100">
        <tr>
          {headers.map((label) => (
            <th key={label} className="px-[4px] py-[3px] font-semibold">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join("-")}>
            {row.map((value, index) => (
              <td key={index} className="border-b border-slate-100 px-[4px] py-[3px]">
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
