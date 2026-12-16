import { type Pattern } from "@/entities/pattern/model/pattern";

export const reciprocityPattern: Pattern = {
  slug: "reciprocity",

  kind: "concept",
  name: "Reciprocity",
  nameKo: "상호성",
  aliases: [
    "듀오링고",
    "Duolingo",
    "상호성의 원칙",
    "호혜성",
    "먼저 주기",
    "받은 만큼 돌려주기",
    "reciprocity principle",
    "give first",
  ],
  category: "habit-motivation",
  example: {
    service: "듀오링고",
    title: "가입 전에 첫 레슨부터 풀게 하기",
  },
  summary: "먼저 받은 사람은 돌려주고 싶어진다",
  description:
    "무언가를 먼저 받은 사람은 그만큼 돌려주고 싶어 하는 경향입니다. 가입이나 결제를 요구하기 전에 쓸모 있는 것을 먼저 보여 주면 부탁을 들어줄 가능성이 커집니다.",
  tags: ["습관과 동기", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/reciprocity/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/reciprocity/ReciprocityDemo").then((m) => m.ReciprocityDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/reciprocity/ReciprocityThumbnail").then(
      (m) => m.ReciprocityThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/reciprocity/ReciprocityDemo.tsx?raw"),
};
