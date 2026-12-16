import { type Pattern } from "@/entities/pattern/model/pattern";

export const fontWeightPattern: Pattern = {
  slug: "font-weight",
  kind: "concept",
  name: "Font Weight",
  nameKo: "글자 굵기",
  aliases: ["폰트 웨이트", "굵게", "볼드", "bold"],
  category: "foundations",
  summary: "중요한 글자를 굵기로 구분",
  description:
    "글자의 두께로 중요한 내용을 구분하는 방법입니다. 모두 보통이면 눈이 머물 곳이 없고, 모두 굵으면 강조가 사라집니다.",
  tags: ["디자인 기초", "Typography"],
  loadGuide: () => import("@/entities/pattern/catalog/font-weight/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/font-weight/FontWeightDemo").then((m) => m.FontWeightDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/font-weight/FontWeightThumbnail").then(
      (m) => m.FontWeightThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/font-weight/FontWeightDemo.tsx?raw"),
};
