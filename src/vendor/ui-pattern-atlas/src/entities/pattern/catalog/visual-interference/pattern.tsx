import { type Pattern } from "@/entities/pattern/model/pattern";

export const visualInterferencePattern: Pattern = {
  slug: "visual-interference",

  kind: "concept",
  name: "Visual Interference",
  nameKo: "시각적 간섭",
  aliases: [
    "흐린 거절 버튼",
    "작은 글씨",
    "시선 유도",
    "인터페이스 간섭",
    "interface interference",
    "hidden decline",
  ],
  category: "dark-patterns",
  summary: "거절이나 중요한 조건을 흐리고 작게 숨기기",
  description:
    "원하는 선택은 크고 밝게, 거절이나 불리한 조건은 흐리고 작게 만들어 눈에 덜 띄게 하는 다크 패턴입니다. 바른 방법은 추천을 강조하더라도 다른 선택을 같은 모양의 버튼으로 분명히 두는 것입니다.",
  tags: ["다크 패턴"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/visual-interference/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/visual-interference/VisualInterferenceDemo").then(
      (m) => m.VisualInterferenceDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/visual-interference/VisualInterferenceThumbnail").then(
      (m) => m.VisualInterferenceThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/visual-interference/VisualInterferenceDemo.tsx?raw"),
};
