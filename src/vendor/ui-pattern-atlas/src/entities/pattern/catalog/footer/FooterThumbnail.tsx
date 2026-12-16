import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const INFO = [
  { term: "상호", detail: "아틀라스 주식회사" },
  { term: "대표", detail: "김하늘" },
] as const;

/** Same footer as FooterDemo: 사업자 정보 opens the company details, then closes them again. */
export function FooterThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-footer contents">
        <span className="absolute top-[8px] left-[12px] h-[5px] w-[96px] rounded bg-slate-200" />
        <span className="absolute top-[18px] left-[12px] h-[5px] w-[70px] rounded bg-slate-100" />
        <span className="absolute top-[32px] left-0 h-[80px] w-full border-t border-slate-200 bg-slate-50" />
        <span className="absolute top-[38px] left-[12px] flex gap-[6px] text-[6.5px] whitespace-nowrap text-slate-600">
          <span>이용약관</span>
          <span className="font-bold text-slate-900">개인정보처리방침</span>
          <span>고객센터</span>
        </span>
        <span className="absolute top-[52px] left-[12px] text-[6.5px] font-medium whitespace-nowrap text-slate-700">
          사업자 정보 ▾
        </span>
        <span className="thumb-anim thumb-footer-info absolute top-[64px] left-[12px] opacity-0">
          {INFO.map((row, index) => (
            <span
              key={row.term}
              className="absolute left-0 flex gap-[6px] text-[6.5px] whitespace-nowrap text-slate-600"
              style={{ top: index * 10 }}
            >
              <span className="text-slate-500">{row.term}</span>
              <span>{row.detail}</span>
            </span>
          ))}
        </span>
        <span className="thumb-anim thumb-footer-copyright absolute top-[66px] left-[12px] text-[6.5px] whitespace-nowrap text-slate-500">
          © 2026 Atlas Inc.
        </span>
        <ThumbCursor motion="thumb-footer-cursor" />
      </div>
    </ThumbStage>
  );
}
