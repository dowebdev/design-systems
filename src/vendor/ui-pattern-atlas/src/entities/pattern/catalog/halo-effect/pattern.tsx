import { type Pattern } from "@/entities/pattern/model/pattern";

export const haloEffectPattern: Pattern = {
  slug: "halo-effect",

  kind: "concept",
  name: "Halo Effect",
  nameKo: "후광 효과",
  aliases: [
    "첫인상 편향",
    "대표 인상 편향",
    "후광 편향",
    "애플 앱스토어",
    "App Store",
    "에디터 추천",
    "halo bias",
    "first impression bias",
  ],
  category: "cognitive-bias",
  example: {
    service: "애플 앱스토어",
    title: "에디터 추천 배지 옆에 구독료·개인정보 라벨 함께 표기",
  },
  summary: "한 가지 두드러진 장점이 전체 품질까지 높게 평가하게 만드는 편향",
  description:
    "수상 이력이나 세련된 브랜드 인상처럼 한 가지 눈에 띄는 긍정적 특성이 무관한 다른 속성(비용, 개인정보, 안정성)에 대한 판단까지 낙관적으로 물들이는 인지 편향입니다. 중요한 선택에서는 핵심 조건을 같은 위계로 나란히 제시해야 합니다.",
  tags: ["인지 편향", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/halo-effect/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/halo-effect/HaloEffectDemo").then((m) => m.HaloEffectDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/halo-effect/HaloEffectThumbnail").then(
      (m) => m.HaloEffectThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/halo-effect/HaloEffectDemo.tsx?raw"),
};
