import { type Pattern } from "@/entities/pattern/model/pattern";

export const containerWidthPattern: Pattern = {
  slug: "container-width",
  kind: "concept",
  name: "Container Width",
  nameKo: "컨테이너 폭",
  aliases: ["본문 폭", "최대 너비", "max width", "measure"],
  category: "spacing",
  summary: "내용이 차지하는 최대 너비",
  description:
    "내용이 차지하는 최대 너비입니다. 넓은 화면에서 글줄이 너무 길면 다음 줄을 찾기 어렵고, 너무 좁으면 줄이 자주 바뀌어 읽는 흐름이 끊깁니다.",
  tags: ["여백과 간격", "max-width"],
  loadGuide: () => import("@/entities/pattern/catalog/container-width/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/container-width/ContainerWidthDemo").then(
      (m) => m.ContainerWidthDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/container-width/ContainerWidthThumbnail").then(
      (m) => m.ContainerWidthThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/container-width/ContainerWidthDemo.tsx?raw"),
};
