import { type Pattern } from "@/entities/pattern/model/pattern";

export const colorContrastPattern: Pattern = {
  slug: "color-contrast",
  kind: "concept",
  name: "Color Contrast",
  nameKo: "색 대비",
  aliases: ["명도 대비", "명암비", "contrast ratio"],
  category: "foundations",
  summary: "글자색과 배경색의 밝기 차이",
  description:
    "글자색과 배경색의 밝기 차이입니다. 차이가 작으면 햇빛 아래나 눈이 약할 때 읽기 어렵습니다. 본문은 4.5:1 이상으로 두고, 덜 중요한 글도 이 기준은 지킵니다.",
  tags: ["디자인 기초", "WCAG"],
  loadGuide: () => import("@/entities/pattern/catalog/color-contrast/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/color-contrast/ColorContrastDemo").then(
      (m) => m.ColorContrastDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/color-contrast/ColorContrastThumbnail").then(
      (m) => m.ColorContrastThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/color-contrast/ColorContrastDemo.tsx?raw"),
};
