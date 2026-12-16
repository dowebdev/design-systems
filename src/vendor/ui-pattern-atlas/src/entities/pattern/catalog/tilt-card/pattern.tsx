import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const tiltCardPattern: Pattern = {
  slug: "tilt-card",
  name: "Tilt Card",
  nameKo: "틸트 카드",
  aliases: ["기울어지는 카드", "입체 카드", "3D card", "parallax card"],
  category: "cursor",
  summary: "포인터 쪽으로 기울어지는 카드",
  description:
    "포인터의 위치에 따라 카드가 입체로 기울고 표면에 옅은 빛이 움직이는 표현입니다. 손에 든 카드처럼 보여 멤버십이나 수집 카드에 어울립니다.",
  tags: [...BASE_TAGS, "CSS 3D transform", "Reduced motion"],
  loadGuide: () => import("@/entities/pattern/catalog/tilt-card/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/tilt-card/TiltCardDemo").then((m) => m.TiltCardDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/tilt-card/TiltCardThumbnail").then(
      (m) => m.TiltCardThumbnail,
    ),
  sources: [
    {
      fileName: "TiltCard.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/tilt-card/TiltCard.tsx?raw"),
    },
    {
      fileName: "TiltCardDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/tilt-card/TiltCardDemo.tsx?raw"),
    },
  ],
};
