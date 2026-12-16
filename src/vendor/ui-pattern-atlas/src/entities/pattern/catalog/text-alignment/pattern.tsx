import { type Pattern } from "@/entities/pattern/model/pattern";

export const textAlignmentPattern: Pattern = {
  slug: "text-alignment",
  kind: "concept",
  name: "Text Alignment",
  nameKo: "글자 정렬",
  aliases: ["텍스트 정렬", "왼쪽 정렬", "가운데 정렬", "양쪽 맞춤", "justify"],
  category: "foundations",
  summary: "여러 줄 글의 시작과 끝을 맞추는 방법",
  description:
    "여러 줄 글의 시작과 끝을 맞추는 방법입니다. 왼쪽을 맞추면 다음 줄을 찾기 쉽고, 가운데는 짧은 글에 어울리며, 양쪽을 맞추면 좁은 칸에서 낱말 사이가 벌어집니다.",
  tags: ["디자인 기초", "Typography"],
  loadGuide: () => import("@/entities/pattern/catalog/text-alignment/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/text-alignment/TextAlignmentDemo").then(
      (m) => m.TextAlignmentDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/text-alignment/TextAlignmentThumbnail").then(
      (m) => m.TextAlignmentThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/text-alignment/TextAlignmentDemo.tsx?raw"),
};
