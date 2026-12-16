import { type Pattern } from "@/entities/pattern/model/pattern";

export const interactionStatesPattern: Pattern = {
  slug: "interaction-states",

  kind: "concept",
  name: "Interaction States",
  nameKo: "상호작용 상태",
  aliases: [
    "버튼 상태",
    "호버 상태",
    "눌림 상태",
    "비활성 상태",
    "hover pressed disabled",
    "UI states",
  ],
  category: "foundations",
  summary: "기본, 올렸을 때, 누를 때, 비활성마다 다른 모양을 준다",
  description:
    "누르거나 고를 수 있는 요소가 기본, 마우스를 올렸을 때, 누르는 순간, 쓸 수 없을 때 각각 다르게 보이도록 정하는 기초입니다. 상태가 구분돼야 눌렀는지, 누를 수 있는지를 바로 압니다.",
  tags: ["디자인 기초", "State"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/interaction-states/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/interaction-states/InteractionStatesDemo").then(
      (m) => m.InteractionStatesDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/interaction-states/InteractionStatesThumbnail").then(
      (m) => m.InteractionStatesThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/interaction-states/InteractionStatesDemo.tsx?raw"),
};
