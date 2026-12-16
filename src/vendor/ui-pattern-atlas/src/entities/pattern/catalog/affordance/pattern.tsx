import { type Pattern } from "@/entities/pattern/model/pattern";

export const affordancePattern: Pattern = {
  slug: "affordance",

  kind: "concept",
  name: "Affordance",
  nameKo: "어포던스",
  aliases: [
    "유튜브",
    "YouTube",
    "행동 유도성",
    "누를 수 있어 보이는 모양",
    "버튼다움",
    "깁슨",
    "노먼",
    "perceived affordance",
  ],
  category: "ux-laws",
  example: {
    service: "유튜브",
    title: "끌 수 있어 보이는 재생 막대 손잡이",
  },
  summary: "생긴 모양과 구조 자체가 무엇을 할 수 있는지 알려 준다",
  description:
    "원래는 물건과 사람 사이의 행동 가능성을 뜻하며, 디지털 UI에서는 주로 모양·입체감 자체가 동작을 암시하는 '지각된 어포던스'를 가리킵니다. 도톰한 버튼이나 잡을 수 있는 둥근 노브처럼 형태만으로 조작 방식을 알아채게 설계합니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/affordance/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/affordance/AffordanceDemo").then((m) => m.AffordanceDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/affordance/AffordanceThumbnail").then(
      (m) => m.AffordanceThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/affordance/AffordanceDemo.tsx?raw"),
};
