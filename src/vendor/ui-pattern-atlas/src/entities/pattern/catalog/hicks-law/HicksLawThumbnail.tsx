import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const PORTAL_MENUS = [
  "뉴스",
  "쇼핑",
  "지도",
  "메일",
  "날씨",
  "증권",
  "웹툰",
  "블로그",
  "카페",
  "동영상",
  "사전",
  "책",
] as const;

/** Replays the Google single search box scene in HicksLawDemo: 메뉴 12개 → 검색창 하나 → 검색 결과. */
export function HicksLawThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-hicks-law contents">
        <div className="absolute top-[6px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <span className="font-semibold text-slate-700">구글</span>
          <span>검색창 하나</span>
        </div>
        <div className="absolute top-[20px] left-[12px] h-[86px] w-[152px] overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50 p-[6px]">
          <div className="grid h-[13px] grid-cols-2 gap-[4px] rounded bg-slate-200/70 p-[1px] text-[5px] font-semibold">
            <span className="relative grid place-items-center">
              <span
                className="thumb-anim thumb-dk-hicks-law-tab-portal absolute inset-0 rounded bg-white shadow-xs"
                style={{ opacity: 0 }}
              />
              <span className="relative text-slate-700">메뉴 12개</span>
            </span>
            <span className="relative grid place-items-center">
              <span className="thumb-anim thumb-dk-hicks-law-tab-single absolute inset-0 rounded bg-white shadow-xs" />
              <span className="relative text-blue-700">검색창 하나</span>
            </span>
          </div>
          <div className="relative mt-[6px] h-[55px]">
            <div
              className="thumb-anim thumb-dk-hicks-law-portal absolute inset-0 grid grid-cols-4 gap-[3px] text-[4.5px]"
              style={{ opacity: 0 }}
            >
              {PORTAL_MENUS.map((menu) => (
                <span
                  key={menu}
                  className="grid place-items-center rounded-[3px] border border-slate-200 bg-white text-slate-700"
                >
                  {menu}
                </span>
              ))}
            </div>
            <div className="thumb-anim thumb-dk-hicks-law-single absolute inset-0 flex flex-col items-center justify-center gap-[5px]">
              <b className="text-[8px] tracking-tight text-slate-800">Google</b>
              <div className="flex h-[16px] w-full items-center justify-between rounded-full border border-slate-300 bg-white py-[1px] pr-[2px] pl-[7px] text-[5px]">
                <span className="text-slate-700">근처 카페</span>
                <span className="grid h-[12px] w-[24px] place-items-center rounded-full bg-blue-600 font-semibold text-white">
                  검색
                </span>
              </div>
              <span className="thumb-anim thumb-dk-hicks-law-result text-[4.5px] font-medium text-blue-700">
                근처 카페 검색 결과
              </span>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-dk-hicks-law-cursor" />
      </div>
    </ThumbStage>
  );
}
