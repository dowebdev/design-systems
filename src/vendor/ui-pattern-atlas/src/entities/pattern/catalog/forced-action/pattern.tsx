import { type Pattern } from "@/entities/pattern/model/pattern";

export const forcedActionPattern: Pattern = {
  slug: "forced-action",

  kind: "concept",
  name: "Forced Action",
  nameKo: "강제 행동",
  aliases: [
    "강제 가입",
    "앱 설치 강요",
    "권한 강요",
    "포스드 액션",
    "forced registration",
    "app install wall",
  ],
  category: "dark-patterns",
  summary: "원하는 것을 하려면 상관없는 일을 먼저 하게 만들기",
  description:
    "보려던 내용이나 쓰려던 기능을 막고, 가입, 앱 설치, 권한 허용처럼 상관없는 일을 먼저 해야 열리게 하는 다크 패턴입니다. 바른 방법은 원래 하려던 일을 먼저 하게 두고, 추가 행동은 고를 수 있게 권하는 것입니다.",
  tags: ["다크 패턴"],
  loadGuide: () => import("@/entities/pattern/catalog/forced-action/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/forced-action/ForcedActionDemo").then(
      (m) => m.ForcedActionDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/forced-action/ForcedActionThumbnail").then(
      (m) => m.ForcedActionThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/forced-action/ForcedActionDemo.tsx?raw"),
};
