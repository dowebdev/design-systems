import { type Pattern } from "@/entities/pattern/model/pattern";

export const lawOfCommonFatePattern: Pattern = {
  slug: "law-of-common-fate",

  kind: "concept",
  name: "Law of Common Fate",
  nameKo: "공동 운명의 법칙",
  aliases: [
    "애플 iOS",
    "Apple iOS",
    "게슈탈트 공동 운명",
    "함께 움직이는 것",
    "공통 운명",
    "묶음 이동",
    "gestalt common fate",
    "move together",
  ],
  category: "ux-laws",
  example: {
    service: "애플 iOS",
    title: "선택한 여러 앱을 한 방향으로 함께 끌어 옮기기",
  },
  summary: "함께 움직이는 것은 한 묶음으로 보인다",
  description:
    "같은 방향, 같은 속도로 함께 움직이는 요소들을 한 묶음으로 보는 게슈탈트 원리입니다. 여러 장을 골라 옮길 때 고른 것이 모두 함께 떠올라 움직이면 무엇이 함께 옮겨지는지 바로 압니다.",
  tags: ["UX 법칙", "게슈탈트"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/law-of-common-fate/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/law-of-common-fate/LawOfCommonFateDemo").then(
      (m) => m.LawOfCommonFateDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/law-of-common-fate/LawOfCommonFateThumbnail").then(
      (m) => m.LawOfCommonFateThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/law-of-common-fate/LawOfCommonFateDemo.tsx?raw"),
};
