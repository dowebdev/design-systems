import type { ReactNode } from "react";

import type { SpacingSize } from "@/entities/pattern/catalog/SpacingCompare";
import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ORDER = ["tight", "fit", "wide"] as const;
const LABELS: Readonly<Record<SpacingSize, string>> = {
  tight: "좁게",
  fit: "알맞게",
  wide: "넓게",
};

/** Shared loop of the spacing and foundation thumbnails: the middle choice, left, right, middle. */
export function SpacingThumb({
  timing,
  labels = LABELS,
  note,
  children,
}: {
  /** Class that sets this thumbnail's own `--thumb-loop` and `--thumb-delay`. */
  readonly timing: string;
  readonly labels?: Readonly<Record<SpacingSize, string>>;
  readonly note: Readonly<Record<SpacingSize, string>>;
  readonly children: (size: SpacingSize) => ReactNode;
}) {
  return (
    <ThumbStage>
      <div className={`${timing} contents`}>
        <div className="absolute top-[5px] left-[8px] grid h-[15px] w-[160px] grid-cols-3 gap-[2px] rounded-[4px] bg-slate-100 p-[1px] text-[7.5px]">
          {ORDER.map((size) => (
            <span key={size} className="relative grid place-items-center">
              <span
                className={`thumb-anim thumb-xsp-${size} absolute inset-0 rounded-[3px] bg-white shadow-sm ${size === "fit" ? "" : "opacity-0"}`}
              />
              <span className="relative">{labels[size]}</span>
            </span>
          ))}
        </div>
        {ORDER.map((size) => (
          <div
            key={size}
            className={`thumb-anim thumb-xsp-${size} absolute inset-0 ${size === "fit" ? "" : "opacity-0"}`}
          >
            <div className="absolute top-[24px] left-[8px] grid h-[70px] w-[160px] place-items-center overflow-hidden rounded-[7px] bg-slate-50">
              {children(size)}
            </div>
            <p className="absolute top-[97px] left-[8px] text-[7.5px] text-slate-600">
              {note[size]}
            </p>
          </div>
        ))}
        <ThumbCursor motion="thumb-xsp-cursor" />
      </div>
    </ThumbStage>
  );
}
