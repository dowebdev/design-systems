import { type Pattern } from "@/entities/pattern/model/pattern";

export const endowmentEffectPattern: Pattern = {
  slug: "endowment-effect",

  kind: "concept",
  name: "Endowment Effect",
  nameKo: "보유 효과",
  aliases: [
    "소유 효과",
    "내 것 애착",
    "유튜브 프리미엄",
    "YouTube Premium",
    "무료 체험",
    "endowment effect",
  ],
  category: "habit-motivation",
  example: {
    service: "유튜브 프리미엄",
    title: "무료 체험으로 ‘내 Premium’이 된 혜택에 생기는 애착",
  },
  summary: "이미 내 것이라고 느끼면 더 높은 가치를 매긴다",
  description:
    "아직 갖지 않았을 때보다 한 번 내 소유·내 혜택으로 받아들이는 순간 같은 대상의 가치를 더 크게 느끼는 경향입니다. 무료 체험을 줄 때는 결제일을 함께 밝히고 해지와 데이터 내보내기를 언제든 열어 둬야 신뢰가 남습니다.",
  tags: ["습관과 동기", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/endowment-effect/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/endowment-effect/EndowmentEffectDemo").then(
      (m) => m.EndowmentEffectDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/endowment-effect/EndowmentEffectThumbnail").then(
      (m) => m.EndowmentEffectThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/endowment-effect/EndowmentEffectDemo.tsx?raw"),
};
