import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Replays the App Store Editors' Choice vs balanced fee/privacy info toggle in HaloEffectDemo. */
export function HaloEffectThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-halo-effect contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">애플 앱스토어</span>
          <span>핵심 조건 함께 표기</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 text-[5.5px]">
          <div
            className="thumb-anim thumb-halo-a absolute inset-0 flex flex-col justify-between p-[6px]"
            style={{ opacity: 0 }}
          >
            <div className="grid grid-cols-2 gap-[2px] rounded bg-slate-200/80 p-[1.5px] text-[5px]">
              <span className="rounded bg-white py-[1.5px] text-center font-semibold">
                수상 배지만 강조
              </span>
              <span className="py-[1.5px] text-center text-slate-600">핵심 조건 함께 표기</span>
            </div>
            <div className="rounded border border-slate-200 bg-white p-[5px]">
              <div className="flex items-center gap-[3px]">
                <p className="font-semibold text-slate-900">포커스 노트</p>
                <span className="rounded-full bg-amber-100 px-[3px] py-[0.5px] text-[4.5px] font-semibold text-amber-800">
                  에디터 추천
                </span>
              </div>
              <p className="mt-[2px] text-[4.8px] text-slate-600">올해의 앱 수상 · 미니멀 디자인</p>
            </div>
          </div>
          <div className="thumb-anim thumb-halo-b absolute inset-0 flex flex-col justify-between p-[6px]">
            <div className="grid grid-cols-2 gap-[2px] rounded bg-slate-200/80 p-[1.5px] text-[5px]">
              <span className="py-[1.5px] text-center text-slate-600">수상 배지만 강조</span>
              <span className="rounded bg-white py-[1.5px] text-center font-semibold">
                핵심 조건 함께 표기
              </span>
            </div>
            <div className="rounded border border-blue-200 bg-white p-[5px]">
              <div className="flex items-center gap-[3px]">
                <p className="font-semibold text-slate-900">포커스 노트</p>
                <span className="rounded-full bg-amber-100 px-[3px] py-[0.5px] text-[4.5px] font-semibold text-amber-800">
                  에디터 추천
                </span>
              </div>
              <p className="mt-[2px] text-[4.8px] text-slate-600">올해의 앱 수상 · 미니멀 디자인</p>
              <p className="mt-[2px] text-[4.8px] font-medium text-slate-700">
                구독 월 9,900원 · 위치 데이터 수집
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-halo-cursor" />
      </div>
    </ThumbStage>
  );
}
