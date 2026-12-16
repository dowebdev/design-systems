import { type Pattern } from "@/entities/pattern/model/pattern";

export const semanticColorPattern: Pattern = {
  slug: "semantic-color",

  kind: "concept",
  name: "Semantic Color",
  nameKo: "시맨틱 색",
  aliases: ["역할 색", "의미 색", "색 토큰", "상태 색", "color tokens", "semantic tokens"],
  category: "foundations",
  summary: "색에 'blue-600' 대신 성공, 위험 같은 역할 이름을 붙여 쓴다",
  description:
    "색을 값이 아니라 성공, 위험, 주의 같은 역할 이름으로 정해 쓰는 방식입니다. 같은 뜻에는 어디서나 같은 색이 쓰이고, 테마를 바꿀 때도 역할에 붙은 값만 바꾸면 됩니다.",
  tags: ["디자인 기초", "Color"],
  loadGuide: () => import("@/entities/pattern/catalog/semantic-color/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/semantic-color/SemanticColorDemo").then(
      (m) => m.SemanticColorDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/semantic-color/SemanticColorThumbnail").then(
      (m) => m.SemanticColorThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/semantic-color/SemanticColorDemo.tsx?raw"),
};
