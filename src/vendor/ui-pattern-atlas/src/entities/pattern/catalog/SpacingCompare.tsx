import { useState, type ReactNode } from "react";

export type SpacingSize = "tight" | "fit" | "wide";

export interface SpacingOption {
  readonly size: SpacingSize;
  /** Shown on the switch, e.g. "좁게". */
  readonly label: string;
  /** The value in use, e.g. "패딩 4px". */
  readonly note: string;
}

/**
 * Switch over a sample drawn with too little, a fitting amount and too much of one thing: space
 * in the spacing demos, size, color or shape in the foundation ones. Each demo passes its own
 * options, so its copy lives in the demo.
 */
export function SpacingCompare({
  name,
  legend,
  options,
  children,
}: {
  readonly name: string;
  readonly legend: string;
  readonly options: readonly SpacingOption[];
  readonly children: (size: SpacingSize) => ReactNode;
}) {
  const [size, setSize] = useState<SpacingSize>("fit");
  const note = options.find((option) => option.size === size)?.note;
  return (
    <section className="grid w-full max-w-md gap-2 text-slate-900">
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">
        <legend className="sr-only">{legend}</legend>
        {options.map((option) => (
          <label
            key={option.size}
            className="flex-1 cursor-pointer rounded-md py-1.5 text-center has-checked:bg-white has-checked:font-semibold has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
          >
            <input
              type="radio"
              name={`${name}-size`}
              className="sr-only"
              checked={size === option.size}
              onChange={() => setSize(option.size)}
            />
            {option.label}
          </label>
        ))}
      </fieldset>
      <div className="grid h-52 place-items-center overflow-hidden rounded-2xl bg-slate-50">
        {children(size)}
      </div>
      <p role="status" className="text-sm text-slate-600">
        {note}
      </p>
    </section>
  );
}
