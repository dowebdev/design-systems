import { SpacingThumb } from "@/entities/pattern/catalog/SpacingThumb";

const LABELS = { tight: "없음", fit: "알맞게", wide: "진하게" };
const NOTE = { tight: "그림자 없음", fit: "흐림 24px, 진하기 18%", wide: "흐림 24px, 진하기 70%" };
const SHADOWS = {
  tight: "none",
  fit: "0 3px 9px rgb(15 23 42 / 0.18)",
  wide: "0 3px 9px rgb(15 23 42 / 0.7)",
};

/** Same menu as ElevationDemo: no shadow, then too dark a shadow. */
export function ElevationThumbnail() {
  return (
    <SpacingThumb timing="thumb-t-elevation" labels={LABELS} note={NOTE}>
      {(size) => (
        <div className="relative h-[60px] w-[124px] rounded-[6px] bg-white p-[7px] text-[7px] whitespace-nowrap text-slate-500">
          <p>서울숲 산책 모임</p>
          <p className="mt-[5px]">토요일 오전 10시</p>
          <p className="mt-[5px]">참가자 8명</p>
          <div
            className="absolute top-[14px] right-[10px] w-[52px] rounded-[4px] bg-white py-[2px] text-slate-900"
            style={{ boxShadow: SHADOWS[size] }}
          >
            <p className="px-[6px] py-[3px]">수정하기</p>
            <p className="px-[6px] py-[3px]">공유하기</p>
          </div>
        </div>
      )}
    </SpacingThumb>
  );
}
