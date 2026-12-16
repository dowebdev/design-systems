import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same product as StickyActionBarDemo: the text scrolls under the bar; 장바구니 담기 stays in reach. */
export function StickyActionBarThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-sticky-action-bar contents">
        {/* The phone keeps StickyActionBarDemo's proportions (w-56 × h-72). */}
        <div className="absolute top-[3px] left-[46px] h-[106px] w-[84px] overflow-hidden rounded-[12px] border-2 border-slate-900 bg-white">
          <div
            className="thumb-anim thumb-sab-page text-[6px] leading-[8px] text-slate-700"
            style={{ transform: "translateY(-44px)" }}
          >
            <span className="block h-[40px] bg-gradient-to-br from-amber-200 to-rose-300" />
            <div className="space-y-[3px] p-[5px]">
              <p className="text-[7.5px] font-semibold text-slate-900">린넨 셔츠</p>
              <p>가볍고 시원한 린넨 셔츠예요. 봄부터 초가을까지 입기 좋아요.</p>
              <p>세탁기에 넣어도 되지만 찬물에 단독 세탁을 권해요.</p>
              <p>모델은 키 175cm, M 사이즈를 입었어요.</p>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex h-[24px] items-center justify-between border-t border-slate-200 bg-white px-[4px]">
            <span className="text-[5px] leading-[7px] whitespace-nowrap text-slate-500">
              판매가
              <b className="block text-[6.5px] text-slate-900">39,000원</b>
            </span>
            <span className="relative grid h-[14px] w-[38px] place-items-center rounded-[3px] bg-slate-900 text-[5.5px] font-semibold whitespace-nowrap text-white">
              <span className="thumb-anim thumb-sab-idle opacity-0">장바구니 담기</span>
              <span className="thumb-anim thumb-sab-done absolute">담았어요</span>
            </span>
          </div>
        </div>
        <ThumbCursor motion="thumb-sab-cursor" />
      </div>
    </ThumbStage>
  );
}
