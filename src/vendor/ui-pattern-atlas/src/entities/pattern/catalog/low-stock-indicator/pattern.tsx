import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const lowStockIndicatorPattern: Pattern = {
  slug: "low-stock-indicator",

  name: "Low Stock Indicator",
  nameKo: "재고 표시",
  aliases: [
    "옵션별 재입고 알림",
    "입고 알림 신청",
    "남은 수량",
    "품절 표시",
    "재고 부족",
    "low stock",
    "sold out",
  ],
  category: "pricing-display",
  summary: "옵션마다 재고를 확인하고 품절 사이즈의 재입고 알림을 신청·취소",
  description:
    "사이즈를 고르면 재고 있음, 남은 수량, 품절 중 해당 상태를 보여 줍니다. 품절 사이즈마다 재입고 알림을 따로 신청하거나 취소할 수 있습니다. 다른 사이즈로 이동했다 돌아와도 각 옵션의 신청 상태를 확인할 수 있습니다.",
  tags: [...BASE_TAGS, "aria-live", "radio", "SVG"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/low-stock-indicator/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/low-stock-indicator/LowStockIndicatorDemo").then(
      (m) => m.LowStockIndicatorDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/low-stock-indicator/LowStockIndicatorThumbnail").then(
      (m) => m.LowStockIndicatorThumbnail,
    ),
  sources: [
    {
      fileName: "LowStockIndicator.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/low-stock-indicator/LowStockIndicator.tsx?raw"),
    },
    {
      fileName: "LowStockIndicatorDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/low-stock-indicator/LowStockIndicatorDemo.tsx?raw"),
    },
  ],
};
