import { type Pattern } from "@/entities/pattern/model/pattern";

export const figureGroundPattern: Pattern = {
  slug: "figure-ground",

  kind: "concept",
  name: "Figure-Ground",
  nameKo: "전경과 배경",
  aliases: [
    "애플 iOS",
    "Apple iOS",
    "전경 배경",
    "형과 바탕",
    "루빈의 꽃병",
    "앞뒤 구분",
    "figure ground",
    "gestalt figure-ground",
  ],
  category: "ux-laws",
  example: {
    service: "애플 iOS",
    title: "공유 시트 뒤 화면을 어둡게 가리기",
  },
  summary: "사람은 화면을 앞에 놓인 것과 뒤의 바탕으로 나눠 본다",
  description:
    "시야를 앞에 놓인 대상(전경)과 그 뒤의 바탕(배경)으로 나눠 보는 게슈탈트 원리입니다. 모달 뒤를 어둡게 하면 대화상자가 앞으로 떠올라 지금 볼 곳이 분명해집니다.",
  tags: ["UX 법칙", "게슈탈트"],
  loadGuide: () => import("@/entities/pattern/catalog/figure-ground/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/figure-ground/FigureGroundDemo").then(
      (m) => m.FigureGroundDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/figure-ground/FigureGroundThumbnail").then(
      (m) => m.FigureGroundThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/figure-ground/FigureGroundDemo.tsx?raw"),
};
