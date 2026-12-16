import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const hoverRevealPattern: Pattern = {
  slug: "hover-reveal",
  name: "Hover Reveal",
  nameKo: "호버 리빌",
  aliases: ["이미지 미리보기", "호버 이미지", "목록 미리보기", "hover image"],
  category: "cursor",
  summary: "이름을 가리키면 사진이 따라 나타남",
  description:
    "글자만 있는 목록에서 이름을 가리키면 그 사진이 포인터 옆에 나타나 따라다니는 패턴입니다. 목록을 짧게 유지하면서 고르기 전에 미리 볼 수 있습니다.",
  tags: [...BASE_TAGS, "Pointer events", "Focus"],
  loadGuide: () => import("@/entities/pattern/catalog/hover-reveal/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/hover-reveal/HoverRevealDemo").then(
      (m) => m.HoverRevealDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/hover-reveal/HoverRevealThumbnail").then(
      (m) => m.HoverRevealThumbnail,
    ),
  sources: [
    {
      fileName: "HoverReveal.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/hover-reveal/HoverReveal.tsx?raw"),
    },
    {
      fileName: "HoverRevealDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/hover-reveal/HoverRevealDemo.tsx?raw"),
    },
  ],
};
