import { type Pattern } from "@/entities/pattern/model/pattern";

export const borderRadiusPattern: Pattern = {
  slug: "border-radius",
  kind: "concept",
  name: "Border Radius",
  nameKo: "모서리 둥글기",
  aliases: ["라운드", "둥근 모서리", "코너 반경", "rounded corner"],
  category: "foundations",
  summary: "상자 모서리를 깎은 정도",
  description:
    "상자 모서리를 깎은 정도입니다. 각지면 단단하고 둥글면 부드러워 보입니다. 상자 안의 상자는 바깥 값에서 여백을 뺀 만큼 깎아야 두 모서리가 나란해 보입니다.",
  tags: ["디자인 기초", "Shape"],
  loadGuide: () => import("@/entities/pattern/catalog/border-radius/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/border-radius/BorderRadiusDemo").then(
      (m) => m.BorderRadiusDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/border-radius/BorderRadiusThumbnail").then(
      (m) => m.BorderRadiusThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/border-radius/BorderRadiusDemo.tsx?raw"),
};
