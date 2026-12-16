import { type Pattern } from "@/entities/pattern/model/pattern";

export const paddingPattern: Pattern = {
  slug: "padding",
  kind: "concept",
  name: "Padding",
  nameKo: "패딩",
  aliases: ["안쪽 여백", "내부 여백", "inner spacing"],
  category: "spacing",
  summary: "테두리와 내용 사이의 안쪽 여백",
  description:
    "상자의 테두리와 그 안의 내용 사이에 두는 여백입니다. 좁으면 글자가 테두리에 붙어 답답하고, 너무 넓으면 내용에 비해 상자만 커 보입니다.",
  tags: ["여백과 간격"],
  loadGuide: () => import("@/entities/pattern/catalog/padding/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/padding/PaddingDemo").then((m) => m.PaddingDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/padding/PaddingThumbnail").then((m) => m.PaddingThumbnail),
  loadDemoSource: () => import("@/entities/pattern/catalog/padding/PaddingDemo.tsx?raw"),
};
