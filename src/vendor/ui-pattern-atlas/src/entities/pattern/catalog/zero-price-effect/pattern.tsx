import { type Pattern } from "@/entities/pattern/model/pattern";

export const zeroPriceEffectPattern: Pattern = {
  slug: "zero-price-effect",

  kind: "concept",
  name: "Zero-Price Effect",
  nameKo: "무료 효과",
  aliases: [
    "아마존",
    "Amazon",
    "제로 프라이스 효과",
    "무료의 힘",
    "무료 배송",
    "공짜 효과",
    "zero price",
    "free shipping",
  ],
  category: "pricing-psychology",
  example: {
    service: "아마존",
    title: "무료 배송까지 남은 금액 안내",
  },
  summary: "0원은 몇 원보다 훨씬 크게 끌린다",
  description:
    "값이 0원이 되는 순간 사람들은 작은 금액이 남았을 때보다 훨씬 쉽게 결정합니다. 총액이 같아도 배송비를 상품가에 넣고 '무료 배송'이라고 적으면 더 많이 고릅니다.",
  tags: ["가격의 심리", "가격 인식"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/zero-price-effect/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/zero-price-effect/ZeroPriceEffectDemo").then(
      (m) => m.ZeroPriceEffectDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/zero-price-effect/ZeroPriceEffectThumbnail").then(
      (m) => m.ZeroPriceEffectThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/zero-price-effect/ZeroPriceEffectDemo.tsx?raw"),
};
