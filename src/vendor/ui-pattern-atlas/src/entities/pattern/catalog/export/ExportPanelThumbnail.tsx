import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Radio({ left, motion, label }: { left: number; motion: string; label: string }) {
  return (
    <span className="absolute top-[38px]" style={{ left }}>
      <span className="absolute size-[9px] rounded-full border border-slate-400" />
      <span
        className={`thumb-anim ${motion} absolute size-[9px] rounded-full border-[2.5px] border-blue-600 bg-white`}
      />
      <span className="absolute left-[13px] text-[8px] leading-[9px] whitespace-nowrap">
        {label}
      </span>
    </span>
  );
}

/** Same panel as ExportPanelDemo: pick PDF, 내보내기, then the file name. */
export function ExportPanelThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-export contents">
        <p className="absolute top-[8px] left-[20px] text-[8.5px] font-semibold">11월 주문 내역</p>
        <p className="absolute top-[24px] left-[20px] text-[7px] text-slate-600">파일 형식</p>
        <Radio left={20} motion="thumb-yex-csv opacity-0" label="CSV" />
        <Radio left={62} motion="thumb-yex-pdf" label="PDF" />
        <span className="absolute top-[56px] left-[20px] w-[136px] rounded-[5px] bg-blue-600 text-center text-[8.5px] leading-[19px] font-semibold text-white">
          내보내기
        </span>
        <p className="thumb-anim thumb-yex-done absolute top-[84px] left-[20px] text-[7.5px] whitespace-nowrap text-slate-600">
          주문내역_11월.pdf 파일을 만들었어요
        </p>
        <ThumbCursor motion="thumb-yex-cursor" />
      </div>
    </ThumbStage>
  );
}
