import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const spotlightPattern: Pattern = {
  slug: "spotlight",
  name: "Spotlight",
  nameKo: "스포트라이트",
  aliases: ["조명 효과", "빛 따라오기", "커서 조명", "cursor light", "glow cursor"],
  category: "cursor",
  summary: "포인터를 따라 빛이 어두운 화면을 비춤",
  description:
    "어두운 배경에서 포인터를 따라다니는 빛이 글자를 밝히는 표현입니다. 빛이 없어도 글자를 읽을 수 있게 두고, 빛은 밝기만 더합니다.",
  tags: [...BASE_TAGS, "radial-gradient", "Pointer events"],
  loadGuide: () => import("@/entities/pattern/catalog/spotlight/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/spotlight/SpotlightDemo").then((m) => m.SpotlightDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/spotlight/SpotlightThumbnail").then(
      (m) => m.SpotlightThumbnail,
    ),
  sources: [
    {
      fileName: "Spotlight.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/spotlight/Spotlight.tsx?raw"),
    },
    {
      fileName: "SpotlightDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/spotlight/SpotlightDemo.tsx?raw"),
    },
  ],
};
