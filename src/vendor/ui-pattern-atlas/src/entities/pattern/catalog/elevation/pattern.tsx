import { type Pattern } from "@/entities/pattern/model/pattern";

export const elevationPattern: Pattern = {
  slug: "elevation",
  kind: "concept",
  name: "Elevation",
  nameKo: "그림자 단계",
  aliases: ["그림자", "고도", "drop shadow", "box shadow"],
  category: "foundations",
  summary: "떠 있는 높이를 그림자로 표시",
  description:
    "상자가 바닥에서 떠 있는 높이를 그림자로 나타낸 단계입니다. 없으면 메뉴가 뒤 내용과 섞이고, 너무 진하면 그림자만 눈에 띕니다. 높이 뜰수록 넓고 옅게 씁니다.",
  tags: ["디자인 기초", "Shadow"],
  loadGuide: () => import("@/entities/pattern/catalog/elevation/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/elevation/ElevationDemo").then((m) => m.ElevationDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/elevation/ElevationThumbnail").then(
      (m) => m.ElevationThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/elevation/ElevationDemo.tsx?raw"),
};
