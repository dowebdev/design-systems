import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same comparison as PersonaDemo: the action on the 인구통계만 side, then on the 목표와 불편 side. */
export function PersonaThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-persona contents">
        <div className="absolute top-[4px] left-[12px] grid h-[13px] w-[152px] grid-cols-2 gap-[2px] rounded bg-slate-100 p-[1px] text-[6px]">
          <span className="relative grid place-items-center">
            <span className="thumb-anim thumb-dp-per-sa absolute inset-0 rounded bg-white shadow-xs ring-1 ring-slate-300" />
            <span className="relative whitespace-nowrap text-slate-700">인구통계만</span>
          </span>
          <span className="relative grid place-items-center">
            <span
              className="thumb-anim thumb-dp-per-sb absolute inset-0 rounded bg-blue-50 ring-1 ring-blue-300"
              style={{ opacity: 0 }}
            />
            <span className="relative whitespace-nowrap text-blue-800">목표와 불편</span>
          </span>
        </div>
        <div className="absolute top-[22px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-white">
          <div style={{ zoom: 0.5 }} className="grid w-[304px] p-3.5 text-slate-900">
            <div className="thumb-anim thumb-dp-per-d0 col-start-1 row-start-1">
              <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  나이와 취미만 적음
                </span>
                <p className="text-xs text-slate-700">
                  서울 거주 · 취미는 요가 · 스마트폰으로 장보기
                </p>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                다음 기능 고르기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-per-d1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-slate-100/80 ring-1 ring-slate-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-slate-700 text-white">
                  나이와 취미만 적음
                </span>
                <p className="text-xs text-slate-700">
                  서울 거주 · 취미는 요가 · 스마트폰으로 장보기
                </p>
              </div>
              <p className="mt-2.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-800">
                나이와 취미로는 고를 근거가 없어요
              </p>
            </div>
            <div
              className="thumb-anim thumb-dp-per-g0 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  목표, 불편, 근거를 적음
                </span>
                <ul className="space-y-1 text-xs text-slate-700">
                  <li>목표: 퇴근 후 20분 안에 장보기 끝내기</li>
                  <li>불편: 배송 시간을 고를 수 없어요</li>
                </ul>
              </div>
              <span className="inline-block text-center mt-2.5 w-full rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
                다음 기능 고르기
              </span>
            </div>
            <div
              className="thumb-anim thumb-dp-per-g1 col-start-1 row-start-1"
              style={{ opacity: 0 }}
            >
              <p className="text-sm font-bold">김하늘 · 32세 · 회사원</p>
              <div className="-mx-1.5 rounded-xl p-1.5 bg-blue-50/80 ring-1 ring-blue-300 mt-2.5">
                <span className="mb-1 inline-block rounded px-1.5 py-0.5 text-[10px] leading-none font-semibold bg-blue-700 text-white">
                  목표, 불편, 근거를 적음
                </span>
                <ul className="space-y-1 text-xs text-slate-700">
                  <li>목표: 퇴근 후 20분 안에 장보기 끝내기</li>
                  <li>불편: 배송 시간을 고를 수 없어요</li>
                </ul>
              </div>
              <p className="mt-2.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800">
                배송 시간 선택을 먼저 만들어요 · 인터뷰 8명 중 6명
              </p>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dp-per-cursor" />
      </div>
    </ThumbStage>
  );
}
