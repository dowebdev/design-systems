import { type Pattern } from "@/entities/pattern/model/pattern";

export const letterSpacingPattern: Pattern = {
  slug: "letter-spacing",
  kind: "concept",
  name: "Letter Spacing",
  nameKo: "자간",
  aliases: ["글자 간격", "트래킹", "tracking"],
  category: "spacing",
  summary: "글자와 글자 사이의 간격",
  description:
    "글자와 글자 사이의 간격입니다. 한글은 큰 제목에서 살짝 좁히면 단단해 보이고, 지나치게 좁히면 글자가 겹치고 넓히면 낱말로 읽히지 않습니다.",
  tags: ["여백과 간격", "Typography"],
  loadGuide: () => import("@/entities/pattern/catalog/letter-spacing/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/letter-spacing/LetterSpacingDemo").then(
      (m) => m.LetterSpacingDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/letter-spacing/LetterSpacingThumbnail").then(
      (m) => m.LetterSpacingThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/letter-spacing/LetterSpacingDemo.tsx?raw"),
};
