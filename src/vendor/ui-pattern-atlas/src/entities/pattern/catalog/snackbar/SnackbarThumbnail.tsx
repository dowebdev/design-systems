import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same shop as SnackbarDemo: 장바구니에 담기, then 보러 가기 on the snackbar opens the cart. */
export function SnackbarThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-snackbar contents">
        <div className="thumb-anim thumb-ysn-product absolute inset-0">
          <p className="absolute top-[12px] left-[14px] text-[9px] font-semibold">
            머그컵 12,000원
          </p>
          <span className="absolute top-[32px] left-[14px] w-[148px] rounded-[5px] bg-blue-600 text-center text-[8px] leading-[20px] font-semibold text-white">
            장바구니에 담기
          </span>
        </div>
        <div className="thumb-anim thumb-ysn-cart absolute inset-0 opacity-0">
          <p className="absolute top-[12px] left-[14px] text-[9px] font-semibold">장바구니</p>
          <p className="absolute top-[28px] left-[14px] text-[8px] text-slate-600">머그컵 1개</p>
          <p className="absolute top-[45px] left-[14px] text-[8px] text-slate-700 underline">
            상품으로 돌아가기
          </p>
        </div>
        <div className="thumb-anim thumb-ysn-bar absolute bottom-[8px] left-[10px] flex h-[24px] w-[156px] items-center justify-between rounded-[7px] bg-slate-900 px-[10px] text-[8px] text-white shadow-lg">
          <span>머그컵을 담았어요</span>
          <span className="font-semibold text-sky-300">보러 가기</span>
        </div>
        <ThumbCursor motion="thumb-ysn-cursor" />
      </div>
    </ThumbStage>
  );
}
