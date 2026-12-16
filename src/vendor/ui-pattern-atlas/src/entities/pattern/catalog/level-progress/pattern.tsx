import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const levelProgressPattern: Pattern = {
  slug: "level-progress",

  name: "Level Progress",
  nameKo: "레벨 진행",
  aliases: ["경험치 바", "레벨 바", "등급", "XP", "experience bar", "tier progress"],
  category: "rewards",
  summary: "지금 레벨과 다음 레벨까지 남은 경험치",
  description:
    "지금 레벨과 다음 레벨까지 채운 경험치를 막대와 숫자로 보여 주는 패턴입니다. 활동할 때마다 막대가 차고, 다 차면 레벨이 오르며 남은 경험치가 다음 레벨로 넘어갑니다.",
  tags: [...BASE_TAGS, "progressbar", "aria-valuetext"],
  loadGuide: () => import("@/entities/pattern/catalog/level-progress/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/level-progress/LevelProgressDemo").then(
      (m) => m.LevelProgressDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/level-progress/LevelProgressThumbnail").then(
      (m) => m.LevelProgressThumbnail,
    ),
  sources: [
    {
      fileName: "LevelProgress.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/level-progress/LevelProgress.tsx?raw"),
    },
    {
      fileName: "LevelProgressDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/level-progress/LevelProgressDemo.tsx?raw"),
    },
  ],
};
