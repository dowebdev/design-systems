import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const shinyTextPattern: Pattern = {
  slug: "shiny-text",
  name: "Shiny Text",
  nameKo: "샤이니 텍스트",
  aliases: ["반짝이는 글자", "빛 스침", "shimmer text", "text shimmer"],
  category: "text-motion",
  summary: "글자 위로 빛이 스치고 지나감",
  description:
    "밝은 띠가 글자 위를 비스듬히 지나가 반짝이는 것처럼 보이는 표현입니다. 그라데이션을 글자 모양으로 잘라 쓰므로 글자를 그대로 선택하고 복사할 수 있습니다.",
  tags: [...BASE_TAGS, "background-clip", "Reduced motion"],
  loadGuide: () => import("@/entities/pattern/catalog/shiny-text/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/shiny-text/ShinyTextDemo").then((m) => m.ShinyTextDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/shiny-text/ShinyTextThumbnail").then(
      (m) => m.ShinyTextThumbnail,
    ),
  sources: [
    {
      fileName: "ShinyText.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/shiny-text/ShinyText.tsx?raw"),
    },
    {
      fileName: "ShinyTextDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/shiny-text/ShinyTextDemo.tsx?raw"),
    },
  ],
};
