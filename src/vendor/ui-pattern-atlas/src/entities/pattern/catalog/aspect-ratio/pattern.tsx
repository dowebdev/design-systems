import { type Pattern } from "@/entities/pattern/model/pattern";

export const aspectRatioPattern: Pattern = {
  slug: "aspect-ratio",
  kind: "concept",
  name: "Aspect Ratio",
  nameKo: "화면비",
  aliases: ["가로세로 비율", "종횡비", "사진 비율", "aspect-ratio"],
  category: "foundations",
  summary: "사진과 영상의 가로세로 비율",
  description:
    "사진과 영상의 가로와 세로 비율입니다. 같은 사진도 비율에 따라 잘리는 부분이 달라집니다. 자리를 비율로 미리 잡아 두면 사진이 늦게 떠도 화면이 밀리지 않습니다.",
  tags: ["디자인 기초", "Media"],
  loadGuide: () => import("@/entities/pattern/catalog/aspect-ratio/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/aspect-ratio/AspectRatioDemo").then(
      (m) => m.AspectRatioDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/aspect-ratio/AspectRatioThumbnail").then(
      (m) => m.AspectRatioThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/aspect-ratio/AspectRatioDemo.tsx?raw"),
};
