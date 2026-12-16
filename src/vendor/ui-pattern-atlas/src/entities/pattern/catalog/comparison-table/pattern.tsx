import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const comparisonTablePattern: Pattern = {
  slug: "comparison-table",

  name: "Comparison Table",
  nameKo: "상품 비교 표",
  aliases: [
    "상품 비교",
    "사양 비교",
    "스펙 비교 표",
    "product comparison",
    "spec comparison",
    "compare products",
  ],
  category: "list-table",
  summary: "고른 상품들의 사양을 열로 나란히 비교",
  description:
    "고른 상품을 열로, 사양을 행으로 놓아 같은 사양끼리 줄을 맞춰 비교하는 표 패턴입니다. 차이점만 보기를 켜면 모든 상품이 같은 행은 숨겨집니다.",
  tags: [...BASE_TAGS, "table", "scope"],
  loadGuide: () => import("@/entities/pattern/catalog/comparison-table/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/comparison-table/ComparisonTableDemo").then(
      (m) => m.ComparisonTableDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/comparison-table/ComparisonTableThumbnail").then(
      (m) => m.ComparisonTableThumbnail,
    ),
  sources: [
    {
      fileName: "ComparisonTable.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/comparison-table/ComparisonTable.tsx?raw"),
    },
    {
      fileName: "ComparisonTableDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/comparison-table/ComparisonTableDemo.tsx?raw"),
    },
  ],
};
