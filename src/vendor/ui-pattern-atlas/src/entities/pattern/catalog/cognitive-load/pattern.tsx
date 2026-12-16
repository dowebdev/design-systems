import { type Pattern } from "@/entities/pattern/model/pattern";

export const cognitiveLoadPattern: Pattern = {
  slug: "cognitive-load",

  kind: "concept",
  name: "Cognitive Load",
  nameKo: "인지 부하",
  aliases: [
    "토스",
    "Toss",
    "정신적 부담",
    "인지 부담",
    "생각할 거리 줄이기",
    "작업 기억",
    "mental effort",
    "cognitive load theory",
  ],
  category: "ux-laws",
  example: {
    service: "토스",
    title: "한 화면에 하나씩 묻는 송금",
  },
  summary: "머리로 한 번에 처리할 양이 많을수록 실수하고 지친다",
  description:
    "화면을 이해하고 쓰는 데 드는 정신적 노력의 양입니다. 조건을 한 문단에 몰아 쓰거나 기억해야 할 것을 늘리면 부담이 커지므로, 정보를 나누고 꼭 필요한 것만 남깁니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/cognitive-load/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/cognitive-load/CognitiveLoadDemo").then(
      (m) => m.CognitiveLoadDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/cognitive-load/CognitiveLoadThumbnail").then(
      (m) => m.CognitiveLoadThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/cognitive-load/CognitiveLoadDemo.tsx?raw"),
};
