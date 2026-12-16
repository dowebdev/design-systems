import type { CSSProperties } from "react";
import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const points = [
  [132, 64],
  [146, 59],
  [163, 64],
  [178, 61],
  [133, 81],
  [148, 78],
  [164, 81],
  [180, 79],
] as const;
const scale = 94 / 22;
const clusterX = points.reduce((sum, [x]) => sum + x, 0) / points.length;
const clusterY = points.reduce((sum, [, y]) => sum + y, 0) / points.length;

export function MapMarkerClusteringThumbnail() {
  return (
    <ThumbStage>
      <div className="contents [--thumb-loop:6s]">
        <div className="absolute inset-x-[10px] top-[6px] text-[7px]">
          <div className="flex h-[14px] items-center justify-between">
            <b>연남동 매장</b>
            <span className="thumb-anim rounded border border-slate-300 px-[3px] opacity-40 [animation-name:thumb-map-back]">
              전체 지도
            </span>
          </div>
          <div
            className="relative mt-[2px] h-[74px] overflow-hidden rounded-md border border-emerald-200 bg-stone-100"
            style={
              {
                "--map-view": `translate(${((150 - 156) * scale) / 3}%, ${((75 - 70) * scale) / 1.5}%) scale(${scale})`,
                "--map-start": `translate(${clusterX / 3}%, ${clusterY / 1.5}%)`,
              } as CSSProperties
            }
          >
            <svg
              viewBox="0 0 300 150"
              preserveAspectRatio="none"
              className="thumb-anim absolute size-full [animation-name:thumb-map-camera]"
              aria-hidden="true"
            >
              <rect x="75" y="30" width="60" height="72" rx="5" fill="#c9e4cd" />
              <path d="M-20 165 320 10" stroke="#abd7e4" strokeWidth="10" />
              <path
                d="M0 37H300 M0 65H300 M0 91H300 M0 120H300 M87 0V150 M132 0V150 M155 0V150 M181 0V150 M212 0V150"
                fill="none"
                stroke="white"
                strokeWidth="3"
              />
              <path d="M-5 88 120 80 310 42" fill="none" stroke="#ead2a3" strokeWidth="5" />
            </svg>

            <span
              style={{ left: `${clusterX / 3}%`, top: `${clusterY / 1.5}%` }}
              className="thumb-anim absolute z-10 grid size-[20px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white bg-emerald-700 font-semibold text-white ring-2 ring-emerald-700/20 [animation-name:thumb-map-cluster]"
            >
              8
            </span>
            {points.map(([x, y], index) => (
              <div
                key={x}
                className="thumb-anim absolute inset-0 opacity-0 [animation-name:thumb-map-pin]"
                style={
                  {
                    "--map-end": `translate(${50 + ((x - 156) * scale) / 3}%, ${50 + ((y - 70) * scale) / 1.5}%)`,
                  } as CSSProperties
                }
              >
                <span className="absolute grid size-[13px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white bg-emerald-700 font-semibold text-white">
                  {index === 0 && (
                    <i className="thumb-anim absolute inset-0 rounded-full bg-indigo-700 opacity-0 [animation-name:thumb-map-selection]" />
                  )}
                  <b className="relative">{index + 1}</b>
                </span>
              </div>
            ))}
          </div>
          <p className="relative mt-[2px] text-slate-600">
            <span className="thumb-anim [animation-name:thumb-map-cluster]">매장 8곳</span>
            <span className="thumb-anim absolute inset-0 opacity-0 [animation-name:thumb-map-count]">
              개별 매장 8곳
            </span>
            <span className="thumb-anim absolute inset-0 opacity-0 [animation-name:thumb-map-selection]">
              연남서점
            </span>
          </p>
        </div>
        <ThumbCursor motion="[animation-name:thumb-map-pointer]" />
      </div>
    </ThumbStage>
  );
}
