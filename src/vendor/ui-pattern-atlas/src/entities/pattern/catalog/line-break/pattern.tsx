import { type Pattern } from "@/entities/pattern/model/pattern";

export const lineBreakPattern: Pattern = {
  slug: "line-break",
  kind: "concept",
  name: "Line Breaking",
  nameKo: "줄바꿈",
  aliases: ["단어 단위 줄바꿈", "keep-all", "word-break", "text-wrap"],
  category: "foundations",
  summary: "긴 글이 다음 줄로 넘어가는 자리",
  description:
    "긴 글이 다음 줄로 넘어가는 자리를 정하는 방법입니다. 한글은 글자 단위로 끊으면 낱말이 둘로 나뉘므로 단어 단위로 끊고, 제목은 줄 길이를 고르게 맞추면 더 단정합니다.",
  tags: ["디자인 기초", "word-break"],
  loadGuide: () => import("@/entities/pattern/catalog/line-break/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/line-break/LineBreakDemo").then((m) => m.LineBreakDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/line-break/LineBreakThumbnail").then(
      (m) => m.LineBreakThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/line-break/LineBreakDemo.tsx?raw"),
};
