import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

function Page() {
  return (
    <div className="absolute top-[14px] left-[28px] h-[84px] w-[120px] rounded-[8px] border border-slate-200 bg-white p-[9px]">
      <p className="text-[10px] font-semibold">주말 쿠폰</p>
      <p className="mt-[4px] text-[8px] text-slate-600">모든 상품 10% 할인</p>
      <p className="mt-[8px] rounded-[5px] bg-blue-600 text-center text-[8px] leading-[18px] font-semibold text-white">
        쿠폰 받기
      </p>
    </div>
  );
}

/** Same coupon as DimDemo: the background goes dark under the dialog, then 닫기. */
export function DimThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-dim contents">
        <Page />
        <div className="thumb-anim thumb-xdm-open absolute inset-0">
          <div className="absolute inset-0 bg-slate-950/60" />
          <div className="absolute top-[31px] left-[38px] h-[50px] w-[100px] rounded-[8px] bg-white text-center shadow-lg">
            <p className="mt-[8px] text-[9px] font-semibold">쿠폰을 받았어요</p>
            <p className="mx-auto mt-[5px] w-[76px] rounded-[4px] border border-slate-300 text-[8px] leading-[15px] font-semibold">
              닫기
            </p>
          </div>
        </div>
        <ThumbCursor motion="thumb-xdm-cursor" />
      </div>
    </ThumbStage>
  );
}
