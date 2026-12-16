import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same shop as PopupDemo: 담기 works while the popup is open, then 닫기. */
export function PopupThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-popup contents">
        <p className="absolute top-[11px] left-[12px] text-[8px]">머그컵 12,000원</p>
        <span className="absolute top-[8px] left-[132px] w-[32px] rounded-[5px] bg-blue-600 text-center text-[8px] leading-[17px] font-semibold text-white">
          담기
        </span>
        <p className="thumb-anim thumb-ypu-zero absolute top-[28px] left-[12px] text-[8px] text-slate-600 opacity-0">
          장바구니 0개
        </p>
        <p className="thumb-anim thumb-ypu-one absolute top-[28px] left-[12px] text-[8px] text-slate-600">
          장바구니 1개
        </p>
        <p className="thumb-anim thumb-ypu-closed absolute top-[44px] left-[12px] text-[8px] text-slate-700 underline opacity-0">
          팝업 다시 보기
        </p>
        <div className="thumb-anim thumb-ypu-open absolute top-[48px] left-[58px] h-[58px] w-[110px] rounded-[7px] border border-slate-200 bg-white shadow-lg">
          <p className="absolute top-[7px] left-[8px] text-[8px] font-semibold">주말 쿠폰</p>
          <p className="absolute top-[20px] left-[8px] text-[7.5px] text-slate-600">
            모든 상품 10% 할인
          </p>
          <p className="absolute top-[40px] left-[8px] text-[7px] text-slate-600 underline">
            오늘 그만 보기
          </p>
          <p className="absolute top-[37px] left-[74px] w-[28px] rounded-[4px] border border-slate-300 text-center text-[7px] leading-[13px] font-semibold">
            닫기
          </p>
        </div>
        <ThumbCursor motion="thumb-ypu-cursor" />
      </div>
    </ThumbStage>
  );
}
