import { type Pattern } from "@/entities/pattern/model/pattern";

export const typeScalePattern: Pattern = {
  slug: "type-scale",
  kind: "concept",
  name: "Type Scale",
  nameKo: "글자 크기 단계",
  aliases: ["타입 스케일", "글자 크기 비율", "modular scale"],
  category: "foundations",
  summary: "글자 크기를 정하는 비율",
  description:
    "제목, 소제목, 본문의 크기를 한 비율로 정한 단계입니다. 차이가 작으면 무엇이 제목인지 알기 어렵고, 너무 크면 제목이 화면을 차지해 본문이 밀립니다.",
  tags: ["디자인 기초", "Typography"],
  loadGuide: () => import("@/entities/pattern/catalog/type-scale/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/type-scale/TypeScaleDemo").then((m) => m.TypeScaleDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/type-scale/TypeScaleThumbnail").then(
      (m) => m.TypeScaleThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/type-scale/TypeScaleDemo.tsx?raw"),
};
