import { type Pattern } from "@/entities/pattern/model/pattern";

export const personaPattern: Pattern = {
  slug: "persona",

  kind: "concept",
  name: "Persona",
  nameKo: "페르소나",
  aliases: [
    "사용자 페르소나",
    "가상 인물",
    "대표 사용자",
    "고객 페르소나",
    "user persona",
    "archetype",
  ],
  category: "ux-research",
  summary: "조사에서 찾은 목표와 불편을 한 사람의 모습으로 정리한 문서",
  description:
    "인터뷰와 관찰에서 찾은 사용자의 목표, 상황, 불편을 가상의 한 사람으로 묶어 정리한 문서입니다. 나이와 취미보다 무엇을 하려 하고 어디서 막히는지가 담겨야 디자인 결정에 쓸 수 있습니다.",
  tags: ["UX 리서치", "정성 조사"],
  loadGuide: () => import("@/entities/pattern/catalog/persona/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/persona/PersonaDemo").then((m) => m.PersonaDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/persona/PersonaThumbnail").then((m) => m.PersonaThumbnail),
  loadDemoSource: () => import("@/entities/pattern/catalog/persona/PersonaDemo.tsx?raw"),
};
