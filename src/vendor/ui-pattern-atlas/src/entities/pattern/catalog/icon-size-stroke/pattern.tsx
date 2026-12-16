import { type Pattern } from "@/entities/pattern/model/pattern";

export const iconSizeStrokePattern: Pattern = {
  slug: "icon-size-stroke",

  kind: "concept",
  name: "Icon Size and Stroke",
  nameKo: "아이콘 크기와 선 굵기",
  aliases: [
    "아이콘 크기",
    "아이콘 선 굵기",
    "아이콘 격자",
    "아이콘 세트",
    "icon grid",
    "stroke width",
  ],
  category: "foundations",
  summary: "아이콘을 같은 격자와 같은 선 굵기로 맞춘다",
  description:
    "아이콘을 24px 같은 하나의 격자 위에 같은 선 굵기로 그려 한 세트로 보이게 하는 기초입니다. 크기와 굵기가 제각각이면 화면이 어수선하고 어떤 아이콘이 더 중요한지 잘못 읽힙니다.",
  tags: ["디자인 기초", "Icon"],
  loadGuide: () => import("@/entities/pattern/catalog/icon-size-stroke/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/icon-size-stroke/IconSizeStrokeDemo").then(
      (m) => m.IconSizeStrokeDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/icon-size-stroke/IconSizeStrokeThumbnail").then(
      (m) => m.IconSizeStrokeThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/icon-size-stroke/IconSizeStrokeDemo.tsx?raw"),
};
