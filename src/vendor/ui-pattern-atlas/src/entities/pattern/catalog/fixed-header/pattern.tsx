import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const fixedHeaderPattern: Pattern = {
  slug: "fixed-header",

  name: "Fixed Header",
  nameKo: "고정 헤더",
  aliases: [
    "상시 고정 헤더",
    "상단 고정",
    "고정 상단 바",
    "fixed top bar",
    "pinned header",
    "position fixed",
  ],
  category: "layout",
  summary: "처음부터 끝까지 화면 맨 위에 항상 고정되는 헤더",
  description:
    "스크롤 위치와 관계없이 화면 최상단에 늘 고정되어 있는 헤더입니다. 문서 흐름에서 분리되므로 본문 상단에 헤더 높이만큼 여백을 함께 둡니다.",
  tags: [...BASE_TAGS, "position: fixed", "Header", "Scroll"],
  loadGuide: () => import("@/entities/pattern/catalog/fixed-header/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/fixed-header/FixedHeaderDemo").then(
      (m) => m.FixedHeaderDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/fixed-header/FixedHeaderThumbnail").then(
      (m) => m.FixedHeaderThumbnail,
    ),
  sources: [
    {
      fileName: "FixedHeader.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/fixed-header/FixedHeader.tsx?raw"),
    },
    {
      fileName: "FixedHeaderDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/fixed-header/FixedHeaderDemo.tsx?raw"),
    },
  ],
};
