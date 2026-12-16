import { type Pattern } from "@/entities/pattern/model/pattern";

export const mappingPattern: Pattern = {
  slug: "mapping",

  kind: "concept",
  name: "Mapping",
  nameKo: "매핑",
  aliases: [
    "스포티파이",
    "Spotify",
    "자연스러운 매핑",
    "대응 관계",
    "배치 일치",
    "노먼",
    "natural mapping",
    "control layout",
  ],
  category: "ux-laws",
  example: {
    service: "스포티파이",
    title: "오른쪽으로 끌수록 커지는 음량 막대",
  },
  summary: "조작 버튼을 다루는 대상과 같은 배치로 놓는다",
  description:
    "조작하는 장치와 그 결과가 놓인 모양을 맞추는 원리입니다. 스위치를 실제 조명의 위치대로 놓으면 어느 버튼이 무엇을 켜는지 외우지 않아도 됩니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/mapping/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/mapping/MappingDemo").then((m) => m.MappingDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/mapping/MappingThumbnail").then((m) => m.MappingThumbnail),
  loadDemoSource: () => import("@/entities/pattern/catalog/mapping/MappingDemo.tsx?raw"),
};
