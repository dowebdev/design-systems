import { type Pattern } from "@/entities/pattern/model/pattern";

export const baitAndSwitchPattern: Pattern = {
  slug: "bait-and-switch",

  kind: "concept",
  name: "Bait and Switch",
  nameKo: "미끼와 바꿔치기",
  aliases: [
    "미끼 상품",
    "바꿔치기",
    "미끼 광고",
    "베이트 앤 스위치",
    "bait advertising",
    "switch tactic",
  ],
  category: "dark-patterns",
  summary: "광고한 것과 다른 것을 내미는 수법",
  description:
    "싼 가격이나 원하는 결과를 내걸어 끌어들인 뒤 실제로는 다른 상품이나 동작을 내미는 다크 패턴입니다. 바른 방법은 품절이나 바뀐 조건을 그대로 알리고, 다른 상품은 사용자가 직접 고르게 하는 것입니다.",
  tags: ["다크 패턴"],
  loadGuide: () => import("@/entities/pattern/catalog/bait-and-switch/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/bait-and-switch/BaitAndSwitchDemo").then(
      (m) => m.BaitAndSwitchDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/bait-and-switch/BaitAndSwitchThumbnail").then(
      (m) => m.BaitAndSwitchThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/bait-and-switch/BaitAndSwitchDemo.tsx?raw"),
};
