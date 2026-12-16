import { type Pattern } from "@/entities/pattern/model/pattern";

export const gutterPattern: Pattern = {
  slug: "gutter",
  kind: "concept",
  name: "Gutter",
  nameKo: "거터",
  aliases: ["열 간격", "그리드 간격", "column gap", "grid gap"],
  category: "spacing",
  summary: "격자에서 열과 열 사이의 간격",
  description:
    "여러 열로 나눈 격자에서 열과 열 사이에 두는 빈 간격입니다. 좁으면 항목이 한 덩어리로 보이고, 너무 넓으면 한 줄로 이어 읽기 어렵습니다.",
  tags: ["여백과 간격", "CSS grid"],
  loadGuide: () => import("@/entities/pattern/catalog/gutter/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/gutter/GutterDemo").then((m) => m.GutterDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/gutter/GutterThumbnail").then((m) => m.GutterThumbnail),
  loadDemoSource: () => import("@/entities/pattern/catalog/gutter/GutterDemo.tsx?raw"),
};
