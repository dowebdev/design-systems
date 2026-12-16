import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const prizeWheelPattern: Pattern = {
  slug: "prize-wheel",

  name: "Prize Wheel",
  nameKo: "룰렛",
  aliases: [
    "돌림판",
    "룰렛 이벤트",
    "행운의 룰렛",
    "경품 룰렛",
    "spin the wheel",
    "wheel of fortune",
  ],
  category: "rewards",
  summary: "정해 둔 결과로 천천히 멈추는 경품 돌림판",
  description:
    "버튼을 누르면 돌림판이 돌다가 서서히 멈춰 상품을 알려 주는 이벤트입니다. 결과는 돌기 전에 정해 두고, 멈춘 뒤에만 알리며, 남은 기회를 함께 보여 줍니다.",
  tags: [...BASE_TAGS, "conic-gradient", "prefers-reduced-motion"],
  loadGuide: () => import("@/entities/pattern/catalog/prize-wheel/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/prize-wheel/PrizeWheelDemo").then((m) => m.PrizeWheelDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/prize-wheel/PrizeWheelThumbnail").then(
      (m) => m.PrizeWheelThumbnail,
    ),
  sources: [
    {
      fileName: "PrizeWheel.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/prize-wheel/PrizeWheel.tsx?raw"),
    },
    {
      fileName: "PrizeWheelDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/prize-wheel/PrizeWheelDemo.tsx?raw"),
    },
  ],
};
