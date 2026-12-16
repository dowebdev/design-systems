import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same app as VeggieBurgerDemo: the two-line 메뉴 button opens the menu → 탐색. */
export function VeggieBurgerThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-veggie-burger contents">
        <div className="absolute top-[4px] left-[12px] h-[104px] w-[152px] overflow-hidden rounded-[12px] border border-slate-200 text-[10px]">
          <p className="flex h-[31px] items-center border-b border-slate-100 justify-between px-[9px]">
            <b className="grid text-[12px]">
              <span
                className="thumb-anim thumb-veg-t0 col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                홈
              </span>
              <span className="thumb-anim thumb-veg-t1 col-start-1 row-start-1">탐색</span>
            </b>
            <span className="flex items-center gap-[3px]">
              <svg
                viewBox="0 0 24 24"
                strokeLinecap="round"
                className="size-[23px] stroke-slate-800 stroke-2"
              >
                <path d="M5 9h14M5 15h14" />
              </svg>
              메뉴
            </span>
          </p>
          <p className="px-[9px] py-[7px] text-slate-500">
            가로줄 두 개 아이콘 옆에 메뉴라는 글자를 함께 둬요
          </p>
          <div
            className="thumb-anim thumb-veg-nav absolute inset-0 grid content-start bg-white px-[9px] py-[7px]"
            style={{ opacity: 0 }}
          >
            <span className="justify-self-end text-slate-600">닫기</span>
            {["홈", "탐색", "저장함"].map((item) => (
              <b key={item} className="py-[3px] text-[12px]">
                {item}
              </b>
            ))}
          </div>
        </div>
        <ThumbCursor motion="thumb-veg-cursor" />
      </div>
    </ThumbStage>
  );
}
