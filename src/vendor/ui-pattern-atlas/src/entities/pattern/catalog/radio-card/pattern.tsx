import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const radioCardPattern: Pattern = {
  slug: "radio-card",

  name: "Radio Card",
  nameKo: "선택 카드",
  aliases: [
    "카드형 라디오",
    "라디오 카드",
    "선택형 카드",
    "choice card",
    "selectable card",
    "tile radio",
  ],
  category: "selection",
  summary: "설명이 붙은 카드 중 하나를 고르는 선택지",
  description:
    "가격이나 혜택이 적힌 카드를 나란히 놓고 그중 하나를 고르게 하는 패턴입니다. 카드 전체가 누르는 영역이고, 고른 카드는 테두리와 체크로 표시합니다.",
  tags: [...BASE_TAGS, "radio", "fieldset"],
  loadGuide: () => import("@/entities/pattern/catalog/radio-card/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/radio-card/RadioCardDemo").then((m) => m.RadioCardDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/radio-card/RadioCardThumbnail").then(
      (m) => m.RadioCardThumbnail,
    ),
  sources: [
    {
      fileName: "RadioCards.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/radio-card/RadioCards.tsx?raw"),
    },
    {
      fileName: "RadioCardDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/radio-card/RadioCardDemo.tsx?raw"),
    },
  ],
};
