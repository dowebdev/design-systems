import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same page as FPatternDemo: 시선 흐름 보기 draws the F scan across the headline, lead, and left spine. */
export function FPatternThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-f-pattern contents">
        <div className="absolute top-[4px] left-[24px] h-[86px] w-[128px] rounded-md border border-slate-200 bg-white p-[7px]">
          <p className="text-[7.5px] font-bold text-slate-900">디자인 시스템 가이드</p>
          <p className="mt-[2px] w-[82%] truncate text-[5px] text-slate-600">
            핵심 키워드를 왼쪽 앞에 두면 긴 글도 빠르게 훑어요.
          </p>
          <ul className="mt-[5px] divide-y divide-slate-100 border-t border-slate-100 text-[5.5px]">
            <li className="py-[3px]">
              <b className="block text-slate-900">색상 토큰</b>
              <span className="block truncate text-[4.5px] text-slate-500">
                역할 이름으로 라이트·다크 테마 대응
              </span>
            </li>
            <li className="py-[3px]">
              <b className="block text-slate-900">여백 규칙</b>
              <span className="block truncate text-[4.5px] text-slate-500">
                4px 배수 간격으로 카드와 문단 정렬
              </span>
            </li>
            <li className="py-[3px]">
              <b className="block text-slate-900">접근성 기준</b>
            </li>
          </ul>
          <svg viewBox="0 0 128 86" className="thumb-anim thumb-fp-path absolute inset-0 size-full">
            <path
              d="M11 12 L114 12 M11 26 L88 26 M11 12 L11 78"
              fill="none"
              stroke="#f43f5e"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
          </svg>
          <span className="thumb-anim thumb-fp-eye absolute top-[9.5px] left-[8.5px] size-[5px] rounded-full bg-rose-500 opacity-0" />
        </div>
        <span className="absolute top-[96px] left-[90px] size-[7px] rounded-[1.5px] border border-slate-400" />
        <span className="thumb-anim thumb-fp-path absolute top-[96px] left-[90px] grid size-[7px] place-items-center rounded-[1.5px] bg-blue-600 text-[5px] text-white">
          ✓
        </span>
        <p className="absolute top-[95px] left-[100px] text-[5.5px] text-slate-600">
          시선 흐름 보기
        </p>
        <ThumbCursor motion="thumb-fp-cursor" />
      </div>
    </ThumbStage>
  );
}
