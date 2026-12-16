import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

const ALBUMS = [
  { title: "새벽 재즈", artist: "윤슬 트리오", color: "bg-indigo-900" },
  { title: "주말 드라이브", artist: "모노 클럽", color: "bg-rose-700" },
  { title: "비 오는 날", artist: "윤 하늘", color: "bg-teal-800" },
  { title: "집중 피아노", artist: "오후 네 시", color: "bg-violet-800" },
] as const;

function AlbumShelf({ on, index }: { readonly on: boolean; readonly index: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <b className="text-rose-700">앨범 추천</b>
        {on ? (
          <div className="flex items-center gap-1.5">
            <span>{index + 1} / 4</span>
            <span className="rounded-full bg-rose-700 px-2 py-0.5 text-[10px] font-semibold text-white">
              다음
            </span>
          </div>
        ) : (
          <span className="text-slate-500">2개 표시</span>
        )}
      </div>
      <div className="overflow-hidden">
        <div
          className={
            on
              ? "flex gap-2 motion-safe:transition-transform motion-safe:duration-300"
              : "grid grid-cols-2 gap-2"
          }
          style={
            on ? { transform: `translateX(calc(-${index * 42}% - ${index * 0.5}rem))` } : undefined
          }
        >
          {(on ? [...ALBUMS, ...ALBUMS.slice(0, 2)] : ALBUMS.slice(0, 2)).map((album, i) => {
            const readable = !on || (i >= index && i < index + 2);
            return (
              <div
                key={`${album.title}-${i}`}
                className={`flex h-[76px] min-w-0 flex-col justify-end rounded-md p-2 text-white ${album.color} ${on ? "w-[42%] shrink-0" : ""}`}
              >
                {readable && (
                  <>
                    <b className="text-xs">{album.title}</b>
                    <span className="text-[10px] text-white/85">{album.artist}</span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Replays the 애플 뮤직 example in LawOfClosureDemo: 딱 맞게 자름 → 끝에 걸침, then its key action. */
export function LawOfClosureThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-sx-clo contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[6px] text-slate-500">
          <span className="font-semibold text-slate-800">애플 뮤직</span>
          <span>끝에 걸침</span>
        </div>
        <div className="absolute top-[16px] left-[12px] h-[92px] w-[152px] overflow-hidden rounded-[8px] border border-slate-200 bg-slate-50">
          <div style={{ zoom: 0.5 }} className="w-[304px] p-3 text-xs">
            <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200/80 p-0.5 text-[11px]">
              <span className="relative grid place-items-center py-1">
                <span className="thumb-anim thumb-sx-clo-off absolute inset-0 rounded-md bg-white shadow-xs" />
                <span className="relative text-slate-700">딱 맞게 자름</span>
              </span>
              <span className="relative grid place-items-center py-1">
                <span
                  className="thumb-anim thumb-sx-clo-on absolute inset-0 rounded-md bg-white shadow-xs"
                  style={{ opacity: 0 }}
                />
                <span className="relative text-slate-700">끝에 걸침</span>
              </span>
            </div>
            <div className="mt-2.5 grid">
              <div className="thumb-anim thumb-sx-clo-off col-start-1 row-start-1">
                <AlbumShelf on={false} index={0} />
              </div>
              <div
                className="thumb-anim thumb-sx-clo-a col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <AlbumShelf on index={0} />
              </div>
              <div
                className="thumb-anim thumb-sx-clo-b col-start-1 row-start-1"
                style={{ opacity: 0 }}
              >
                <AlbumShelf on index={1} />
              </div>
            </div>
          </div>
        </div>
        <ThumbCursor motion="thumb-sx-clo-cursor" />
      </div>
    </ThumbStage>
  );
}
