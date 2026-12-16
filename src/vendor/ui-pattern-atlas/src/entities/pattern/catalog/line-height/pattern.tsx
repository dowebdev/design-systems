import { type Pattern } from "@/entities/pattern/model/pattern";

export const lineHeightPattern: Pattern = {
  slug: "line-height",
  kind: "concept",
  name: "Line Height",
  nameKo: "줄 간격",
  aliases: ["행간", "줄 높이", "leading", "line spacing"],
  category: "spacing",
  summary: "글의 줄과 줄 사이 간격",
  description:
    "글자 크기에 견준 한 줄의 높이입니다. 한글 본문은 글자 크기의 1.6배 안팎이 읽기 편하고, 큰 제목은 더 좁게 둡니다.",
  tags: ["여백과 간격", "Typography"],
  loadGuide: () => import("@/entities/pattern/catalog/line-height/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/line-height/LineHeightDemo").then((m) => m.LineHeightDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/line-height/LineHeightThumbnail").then(
      (m) => m.LineHeightThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/line-height/LineHeightDemo.tsx?raw"),
};
