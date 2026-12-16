import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const scratchCardPattern: Pattern = {
  slug: "scratch-card",

  name: "Scratch Card",
  nameKo: "스크래치 카드",
  aliases: [
    "긁는 복권",
    "스크래치 쿠폰",
    "즉석 당첨",
    "긁어서 확인",
    "scratch off",
    "scratch to reveal",
  ],
  category: "rewards",
  summary: "덮개를 긁어 결과를 확인하고 한 번에 열기도 가능",
  description:
    "은색 덮개를 손가락이나 포인터로 긁어 아래의 결과를 확인하는 이벤트입니다. 절반쯤 긁으면 나머지가 저절로 벗겨지고, 긁기 어려운 사람을 위해 한 번에 여는 버튼을 둡니다.",
  tags: [...BASE_TAGS, "Pointer Events", "touch-action"],
  loadGuide: () => import("@/entities/pattern/catalog/scratch-card/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/scratch-card/ScratchCardDemo").then(
      (m) => m.ScratchCardDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/scratch-card/ScratchCardThumbnail").then(
      (m) => m.ScratchCardThumbnail,
    ),
  sources: [
    {
      fileName: "ScratchCard.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/scratch-card/ScratchCard.tsx?raw"),
    },
    {
      fileName: "ScratchCardDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/scratch-card/ScratchCardDemo.tsx?raw"),
    },
  ],
};
