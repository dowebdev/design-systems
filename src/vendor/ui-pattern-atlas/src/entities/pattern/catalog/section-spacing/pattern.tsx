import { type Pattern } from "@/entities/pattern/model/pattern";

export const sectionSpacingPattern: Pattern = {
  slug: "section-spacing",
  kind: "concept",
  name: "Section Spacing",
  nameKo: "섹션 간격",
  aliases: ["영역 간격", "묶음 간격", "section gap"],
  category: "spacing",
  summary: "큰 묶음과 묶음 사이의 간격",
  description:
    "제목과 내용을 한 묶음으로 보고 다음 묶음과 띄우는 큰 간격입니다. 묶음 안의 간격보다 뚜렷하게 커야 어디까지 한 묶음인지 보입니다.",
  tags: ["여백과 간격"],
  loadGuide: () => import("@/entities/pattern/catalog/section-spacing/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/section-spacing/SectionSpacingDemo").then(
      (m) => m.SectionSpacingDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/section-spacing/SectionSpacingThumbnail").then(
      (m) => m.SectionSpacingThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/section-spacing/SectionSpacingDemo.tsx?raw"),
};
