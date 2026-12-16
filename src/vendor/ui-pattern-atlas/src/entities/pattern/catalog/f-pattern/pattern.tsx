import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const fPatternPattern: Pattern = {
  slug: "f-pattern",

  name: "F-pattern",
  nameKo: "F 패턴",
  aliases: ["F 레이아웃", "F형 시선 흐름", "읽기 패턴", "f layout", "f-shaped reading"],
  category: "layout",
  summary: "글이 많은 화면에서 위쪽 두 줄과 왼쪽 축을 따라 핵심 키워드를 배치",
  description:
    "검색 결과·블로그·문서처럼 텍스트가 많은 화면에서 사람이 위쪽을 가로로 두 번 훑고 왼쪽 가장자리를 따라 내려가는 F 모양 시선 흐름에 맞춰 제목과 핵심 단어를 앞쪽에 배치하는 패턴입니다.",
  tags: [...BASE_TAGS, "Visual hierarchy", "Scanning", "CSS grid"],
  loadGuide: () => import("@/entities/pattern/catalog/f-pattern/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/f-pattern/FPatternDemo").then((m) => m.FPatternDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/f-pattern/FPatternThumbnail").then(
      (m) => m.FPatternThumbnail,
    ),
  sources: [
    {
      fileName: "FPattern.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/f-pattern/FPattern.tsx?raw"),
    },
    {
      fileName: "FPatternDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/f-pattern/FPatternDemo.tsx?raw"),
    },
  ],
};
