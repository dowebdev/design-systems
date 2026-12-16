import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

/** Same area as CursorTrailDemo: a tail of dots follows the pointer. */
export function CursorTrailThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-cursor-trail contents">
        <div className="absolute inset-[6px] rounded-[8px] bg-indigo-50 text-center">
          <p className="mt-[30px] text-[15px] leading-[20px] font-bold">새해 인사</p>
          <p className="text-[8px] text-slate-600">포인터를 움직여 보세요</p>
        </div>
        {Array.from({ length: 8 }, (_, index) => {
          const size = 9 - index;
          return (
            <span
              key={index}
              className="thumb-anim thumb-xct-dot absolute top-0 left-0 rounded-full bg-indigo-500"
              style={{
                width: size,
                height: size,
                margin: -size / 2,
                animationDelay: `calc(var(--thumb-delay, 0s) + ${index * 55}ms)`,
              }}
            />
          );
        })}
        <ThumbCursor motion="thumb-xct-cursor" />
      </div>
    </ThumbStage>
  );
}
