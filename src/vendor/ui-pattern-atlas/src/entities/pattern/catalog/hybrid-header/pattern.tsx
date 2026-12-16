import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const hybridHeaderPattern: Pattern = {
  slug: "hybrid-header",

  name: "Hybrid Header",
  nameKo: "하이브리드 헤더",
  aliases: [
    "자동 숨김 헤더",
    "스크롤 반응 헤더",
    "스마트 헤더",
    "hide on scroll",
    "headroom header",
    "auto-hide header",
  ],
  category: "layout",
  summary: "아래로 스크롤할 때 숨기고 위로 올리면 다시 나타나는 헤더",
  description:
    "콘텐츠를 아래로 읽을 때는 헤더를 숨겨 화면 공간을 넓히고, 위로 살짝 스크롤하면 즉시 헤더를 다시 보여 주는 절충형 상단 고정 방식입니다.",
  tags: [...BASE_TAGS, "Hybrid", "Hide on scroll", "Scroll"],
  loadGuide: () => import("@/entities/pattern/catalog/hybrid-header/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/hybrid-header/HybridHeaderDemo").then(
      (m) => m.HybridHeaderDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/hybrid-header/HybridHeaderThumbnail").then(
      (m) => m.HybridHeaderThumbnail,
    ),
  sources: [
    {
      fileName: "HybridHeader.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/hybrid-header/HybridHeader.tsx?raw"),
    },
    {
      fileName: "HybridHeaderDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/hybrid-header/HybridHeaderDemo.tsx?raw"),
    },
  ],
};
