import { type Pattern } from "@/entities/pattern/model/pattern";

export const marginPattern: Pattern = {
  slug: "margin",
  kind: "concept",
  name: "Margin",
  nameKo: "마진",
  aliases: ["바깥 여백", "외부 여백", "outer spacing"],
  category: "spacing",
  summary: "상자와 상자 사이의 바깥 여백",
  description:
    "상자의 바깥쪽에 두어 다른 요소와 떨어뜨리는 여백입니다. 가까우면 한 묶음으로, 멀면 다른 묶음으로 보입니다.",
  tags: ["여백과 간격"],
  loadGuide: () => import("@/entities/pattern/catalog/margin/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/margin/MarginDemo").then((m) => m.MarginDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/margin/MarginThumbnail").then((m) => m.MarginThumbnail),
  loadDemoSource: () => import("@/entities/pattern/catalog/margin/MarginDemo.tsx?raw"),
};
