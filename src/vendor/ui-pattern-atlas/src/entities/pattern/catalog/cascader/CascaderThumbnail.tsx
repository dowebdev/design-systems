import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const REGIONS = ["서울", "경기", "부산"] as const;
const DISTRICTS = ["강남구", "마포구", "종로구"] as const;

/** Same field as CascaderDemo: open it, pick 서울, then 마포구, and the field reads 서울 마포구. */
export function CascaderThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-cascader contents">
        <span className="absolute top-[6px] left-[13px] text-[7px] font-medium">배송 지역</span>
        <span className="absolute top-[17px] left-[13px] h-[18px] w-[150px] rounded-[4px] border border-slate-300" />
        <span className="thumb-anim thumb-cascader-placeholder absolute top-[21px] left-[19px] text-[7px] whitespace-nowrap text-slate-400">
          시·도를 고르세요
        </span>
        <span className="thumb-anim thumb-cascader-value absolute top-[21px] left-[19px] text-[7px] whitespace-nowrap opacity-0">
          서울 마포구
        </span>
        <span className="thumb-anim thumb-cascader-panel absolute top-[39px] left-[13px] h-[54px] w-[150px] rounded-[4px] border border-slate-200 bg-white opacity-0 shadow-md">
          {REGIONS.map((region, index) => (
            <span
              key={region}
              className={`absolute left-[2px] h-[16px] w-[70px] rounded-[2px] pl-[6px] text-[7px] leading-[16px] ${
                index === 0 ? "thumb-anim thumb-cascader-seoul" : ""
              }`}
              style={{ top: 2 + index * 17 }}
            >
              {region}
              <span className="absolute right-[6px] text-slate-400">›</span>
            </span>
          ))}
          <span className="thumb-anim thumb-cascader-districts absolute top-0 left-[75px] h-full w-[74px] border-l border-slate-100 opacity-0">
            {DISTRICTS.map((district, index) => (
              <span
                key={district}
                className="absolute left-[2px] h-[16px] w-[70px] pl-[6px] text-[7px] leading-[16px]"
                style={{ top: 2 + index * 17 }}
              >
                {district}
              </span>
            ))}
          </span>
        </span>
        <ThumbCursor motion="thumb-cascader-cursor" />
      </div>
    </ThumbStage>
  );
}
