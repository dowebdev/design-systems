import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

export function DohertyThresholdThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-doherty-threshold contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <b className="text-slate-700">슬랙</b>
          <span># 디자인-리뷰</span>
        </div>
        <div className="absolute top-[18px] left-[12px] h-[89px] w-[152px] rounded-[8px] border border-slate-200 bg-slate-50">
          {(
            [
              ["fast-idle", true, "idle"],
              ["fast-sent", true, "sent"],
              ["slow-idle", false, "idle"],
              ["slow-wait", false, "waiting"],
              ["slow-sent", false, "sent"],
            ] as const
          ).map(([phase, fast, state]) => (
            <div
              key={phase}
              className={`thumb-anim thumb-slack-${phase} absolute inset-0 flex flex-col justify-between p-[4px]`}
              style={{ opacity: phase === "fast-sent" ? 1 : 0 }}
            >
              <div className="grid grid-cols-2 rounded bg-slate-200 p-[1px] text-center text-[4.8px]">
                {["응답 대기 (0.9초)", "즉시 반영 (0.1초)"].map((text, i) => (
                  <span
                    key={text}
                    className={
                      fast === (i === 1) ? "rounded bg-white py-[1px] font-bold" : "py-[1px]"
                    }
                  >
                    {text}
                  </span>
                ))}
              </div>
              <div style={{ zoom: 0.54 }}>
                <div className="overflow-hidden rounded-lg border border-purple-200 bg-white text-[11px]">
                  <div className="bg-purple-950 px-2 py-1.5 font-bold text-white">
                    # 디자인-리뷰
                  </div>
                  <div className="space-y-1 px-2 py-2 text-slate-800">
                    <p>
                      <b className="mr-1 text-purple-900">지안</b> 내일 10시 어때요?
                    </p>
                    {state === "waiting" && (
                      <p className="text-amber-700">서버 응답 기다리는 중…</p>
                    )}
                    {state === "sent" && (
                      <p>
                        <b className="mr-1 text-teal-800">민수</b> 좋아요!{" "}
                        <span className="text-[9px] text-emerald-700">전송됨</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between rounded border border-slate-300 bg-white px-[3px] py-[1.5px] text-[5px]">
                <span>{state === "idle" ? "좋아요!" : "# 디자인-리뷰"}</span>
                <b className="rounded bg-teal-700 px-[3px] text-white">보내기</b>
              </div>
            </div>
          ))}
        </div>
        <ThumbCursor motion="thumb-ux-doherty-cursor" />
      </div>
    </ThumbStage>
  );
}
