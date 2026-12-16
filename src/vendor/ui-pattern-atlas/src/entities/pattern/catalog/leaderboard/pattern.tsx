import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const leaderboardPattern: Pattern = {
  slug: "leaderboard",

  name: "Leaderboard",
  nameKo: "순위표",
  aliases: ["랭킹", "리더보드", "순위", "챌린지 순위", "ranking", "high scores"],
  category: "rewards",
  summary: "상위 몇 명과 내 순위를 함께 보여 주는 표",
  description:
    "상위 몇 명의 순위 아래에 내 순위를 따로 붙여 보여 주는 표입니다. 순위가 한참 아래여도 스크롤 없이 내 위치를 알 수 있고, 기간을 바꿔 다시 볼 수 있습니다.",
  tags: [...BASE_TAGS, "ol", "aria-pressed"],
  loadGuide: () => import("@/entities/pattern/catalog/leaderboard/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/leaderboard/LeaderboardDemo").then((m) => m.LeaderboardDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/leaderboard/LeaderboardThumbnail").then(
      (m) => m.LeaderboardThumbnail,
    ),
  sources: [
    {
      fileName: "Leaderboard.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/leaderboard/Leaderboard.tsx?raw"),
    },
    {
      fileName: "LeaderboardDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/leaderboard/LeaderboardDemo.tsx?raw"),
    },
  ],
};
