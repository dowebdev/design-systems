import { type Pattern } from "@/entities/pattern/model/pattern";

export const focusIndicatorPattern: Pattern = {
  slug: "focus-indicator",

  kind: "concept",
  name: "Focus Indicator",
  nameKo: "포커스 표시",
  aliases: [
    "포커스 링",
    "포커스 테두리",
    "키보드 포커스",
    "focus-visible",
    "focus ring",
    "outline",
  ],
  category: "foundations",
  summary: "키보드로 지금 어디에 있는지 보여 주는 테두리",
  description:
    "키보드로 이동할 때 지금 고른 요소를 둘러 보여 주는 표시입니다. 기본 outline을 지우고 대신할 표시를 두지 않으면 키보드 사용자는 어디에 있는지 알 수 없습니다.",
  tags: ["디자인 기초", "WCAG"],
  loadGuide: () => import("@/entities/pattern/catalog/focus-indicator/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/focus-indicator/FocusIndicatorDemo").then(
      (m) => m.FocusIndicatorDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/focus-indicator/FocusIndicatorThumbnail").then(
      (m) => m.FocusIndicatorThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/focus-indicator/FocusIndicatorDemo.tsx?raw"),
};
