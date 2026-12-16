import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "글자 단위", fit: "단어 단위", wide: "고르게" };
const NOTE = {
  tight: "word-break: break-all",
  fit: "word-break: keep-all",
  wide: "keep-all, text-wrap: balance",
};
const BREAKS = {
  tight: { wordBreak: "break-all", textWrap: "wrap" },
  fit: { wordBreak: "keep-all", textWrap: "wrap" },
  wide: { wordBreak: "keep-all", textWrap: "balance" },
} as const;

/** Same heading as LineBreakDemo: broken mid-word, then at words in even lines. */
export function LineBreakThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-line-break" labels={LABELS} note={NOTE}>
      {(size) => (
        <p
          className="w-[111.6px] rounded-[6px] bg-white p-[7.2px] text-[9px] leading-[14.4px] font-bold"
          style={BREAKS[size]}
        >
          이번 주말 작은 장터에서 만나요
        </p>
      )}
    </SpacingThumb>
  );
}
