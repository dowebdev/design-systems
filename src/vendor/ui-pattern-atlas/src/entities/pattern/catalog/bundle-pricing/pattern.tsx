import { type Pattern } from "@/entities/pattern/model/pattern";

export const bundlePricingPattern: Pattern = {
  slug: "bundle-pricing",

  kind: "concept",
  name: "Bundle Pricing",
  nameKo: "묶음 가격",
  aliases: [
    "맥도날드",
    "McDonald's",
    "번들 가격",
    "세트 할인",
    "함께 사면 할인",
    "패키지 가격",
    "bundle discount",
    "product bundle",
  ],
  category: "pricing-psychology",
  example: {
    service: "맥도날드",
    title: "버거·사이드·음료를 묶은 세트 가격",
  },
  summary: "함께 쓰는 상품을 묶어 한 값으로 팔면 따로 살 때보다 쉽게 고른다",
  description:
    "함께 쓰는 상품이나 기능을 묶어 한 가격으로 보여 주는 가격 방식입니다. 하나씩 계산하지 않아도 되고 아끼는 금액이 바로 보여, 따로 살 때보다 결정이 빨라집니다.",
  tags: ["가격의 심리", "선택 맥락"],
  loadGuide: () => import("@/entities/pattern/catalog/bundle-pricing/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/bundle-pricing/BundlePricingDemo").then(
      (m) => m.BundlePricingDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/bundle-pricing/BundlePricingThumbnail").then(
      (m) => m.BundlePricingThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/bundle-pricing/BundlePricingDemo.tsx?raw"),
};
