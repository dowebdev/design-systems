import { ThumbCursor, ThumbStage } from "@/entities/pattern/ui/ThumbStage";

export function VariableRewardThumbnail() {
  return (
    <ThumbStage>
      <div className="thumb-t-variable-reward contents">
        <div className="absolute top-[5px] right-[12px] left-[12px] flex items-center justify-between text-[5.5px] text-slate-500">
          <b className="text-slate-700">틱톡</b>
          <span>추천</span>
        </div>
        <div className="absolute top-[20px] left-[12px] flex h-[86px] w-[152px] flex-col overflow-hidden rounded-[6px] bg-zinc-950 text-white">
          <div className="flex justify-center gap-[5px] py-[3px] text-[5px] font-bold">
            <span className="text-zinc-400">팔로잉</span>
            <span className="border-b border-rose-400">추천</span>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden">
            {[
              { handle: "@one.pan", tag: "요리 팁", title: "1분 계란말이 뒤집기", likes: 128 },
              { handle: "@type.lab", tag: "디자인", title: "버튼 여백 4px 규칙", likes: 86 },
              { handle: "@kyoto.walk", tag: "여행", title: "교토 아침 산책 코스", likes: 240 },
              { handle: "@work.notes", tag: "생산성", title: "회의록 3줄 요약법", likes: 74 },
              { handle: "@home.cafe", tag: "커피", title: "집에서 아이스 라떼 비율", likes: 182 },
            ].map((post, index) => (
              <div
                key={post.handle}
                className={
                  "thumb-anim thumb-variable-post absolute inset-0 flex flex-col justify-end px-[7px] pb-[4px]"
                }
                style={{
                  opacity: index === 0 ? 1 : 0,
                  animationDelay: `calc(var(--thumb-loop) * ${index / 5 - 1})`,
                }}
              >
                <b className="text-[5.5px] text-cyan-300">{post.handle}</b>
                <div className="flex items-center justify-between">
                  <b className="text-[7px]">{post.title}</b>
                  <span className="text-[5.5px] text-rose-300">♥ {post.likes}</span>
                </div>
                <span className="mt-[1px] text-[4.8px] text-zinc-300">#{post.tag}</span>
              </div>
            ))}
          </div>
          <span className="border-t border-white/20 py-[3px] text-center text-[5px] font-semibold">
            ↑ 다음 추천 보기
          </span>
        </div>
        <ThumbCursor motion="thumb-hm-variable-cursor" />
      </div>
    </ThumbStage>
  );
}
