import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

export function StatusQuoBiasThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-status-quo-bias contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <b className="text-slate-700">깃허브</b>
          <span>Issues</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] rounded-[9px] border border-slate-200 bg-slate-50">
          {[false, true].map((newUi) => (
            <div
              key={String(newUi)}
              className={`thumb-anim ${newUi ? "thumb-statq-b" : "thumb-statq-a"} absolute inset-0 flex flex-col justify-between p-[5px]`}
              style={{ opacity: newUi ? 0 : 1 }}
            >
              <div style={{ zoom: 0.55 }}>
                <div className="overflow-hidden rounded-lg border border-slate-300 bg-white">
                  <div className="flex items-center justify-between bg-slate-900 px-2 py-1.5 text-[11px] text-white">
                    <b>atlas / web</b>
                    <span>Issues</span>
                  </div>
                  <div className="px-2 py-1.5 text-[11px]">
                    <b className="text-green-700">◉</b> <b>검색 개선</b>{" "}
                    <span className="text-slate-500">#42</span>
                  </div>
                  <div
                    className={
                      newUi
                        ? "ml-4 border-l-2 border-slate-200 px-2 py-1 text-[10px]"
                        : "border-t border-slate-200 px-2 py-1 text-[11px]"
                    }
                  >
                    <b className="text-green-700">◉</b> 키보드 탐색{" "}
                    <span className="text-slate-500">#43</span>
                  </div>
                </div>
              </div>
              <span className="rounded bg-slate-900 py-[3px] text-center text-[5.5px] text-white">
                {newUi ? "이전 화면으로 돌아가기" : "새 화면 체험해 보기"}
              </span>
            </div>
          ))}
        </div>
        <ThumbCursor motion="thumb-statq-cursor" />
      </div>
    </ThumbStage>
  );
}
