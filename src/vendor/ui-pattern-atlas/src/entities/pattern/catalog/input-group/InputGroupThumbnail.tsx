import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Field({
  top,
  label,
  addon,
  side,
}: {
  readonly top: number;
  readonly label: string;
  readonly addon: string;
  readonly side: "prefix" | "suffix";
}) {
  return (
    <>
      <span className="absolute left-[14px] text-[6.5px] font-medium" style={{ top }}>
        {label}
      </span>
      <span
        className="absolute left-[14px] h-[16px] w-[148px] overflow-hidden rounded-[4px] border border-slate-300"
        style={{ top: top + 10 }}
      >
        <span
          className={`absolute top-0 grid h-full place-items-center bg-slate-50 px-[5px] text-[6.5px] text-slate-500 ${
            side === "prefix" ? "left-0 border-r" : "right-0 border-l"
          } border-slate-200`}
        >
          {addon}
        </span>
      </span>
    </>
  );
}

/** Same form as InputGroupDemo: typing a price leaves 원 in place; 무게 and 상품 링크 keep their parts. */
export function InputGroupThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-input-group contents">
        <Field top={6} label="판매 가격" addon="원" side="suffix" />
        <span className="thumb-anim thumb-inputgroup-zero absolute top-[20px] left-[20px] text-[7px] text-slate-400">
          0
        </span>
        <span className="thumb-anim thumb-inputgroup-typed absolute top-[20px] left-[20px] text-[7px] whitespace-nowrap opacity-0">
          12,000
        </span>
        <Field top={40} label="무게" addon="kg" side="suffix" />
        <span className="absolute top-[54px] left-[20px] text-[7px]">1.5</span>
        <Field top={74} label="상품 링크" addon="https://" side="prefix" />
        <span className="absolute top-[88px] left-[52px] text-[7px] whitespace-nowrap text-slate-400">
          shop.example.com
        </span>
        <ThumbCursor motion="thumb-inputgroup-cursor" />
      </div>
    </ThumbStage>
  );
}
