import type { ReactNode } from "react";

import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Card({
  left,
  title,
  price,
  motion,
  selected = false,
  children,
}: {
  readonly left: number;
  readonly title: string;
  readonly price: string;
  readonly motion: string;
  readonly selected?: boolean;
  readonly children?: ReactNode;
}) {
  return (
    <span
      className={`thumb-anim ${motion} absolute top-[22px] h-[54px] w-[72px] rounded-[6px] border-[1.5px] ${
        selected ? "border-blue-600 bg-blue-50" : "border-slate-200 bg-white"
      }`}
      style={{ left }}
    >
      <span className="absolute top-[6px] left-[7px] text-[7.5px] font-semibold">{title}</span>
      <span className="absolute top-[18px] left-[7px] text-[7px] whitespace-nowrap text-slate-700">
        {price}
      </span>
      {children}
    </span>
  );
}

/** Same plans as RadioCardDemo: picking 연간 moves the selection and the next charge, then back. */
export function RadioCardThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-radio-card contents">
        <span className="absolute top-[8px] left-[14px] text-[7.5px] font-medium">결제 주기</span>
        <Card left={14} title="월간" price="월 9,900원" motion="thumb-radiocard-a" selected />
        <Card left={90} title="연간" price="월 8,250원" motion="thumb-radiocard-b">
          <span className="absolute top-[32px] left-[7px] rounded-full bg-emerald-100 px-[4px] text-[6px] whitespace-nowrap text-emerald-800">
            2개월 무료
          </span>
        </Card>
        <span className="thumb-anim thumb-radiocard-monthly absolute top-[88px] right-[14px] text-[7.5px] font-semibold whitespace-nowrap">
          다음 결제 9,900원
        </span>
        <span className="thumb-anim thumb-radiocard-yearly absolute top-[88px] right-[14px] text-[7.5px] font-semibold whitespace-nowrap opacity-0">
          다음 결제 99,000원
        </span>
        <ThumbCursor motion="thumb-radiocard-cursor" />
      </div>
    </ThumbStage>
  );
}
