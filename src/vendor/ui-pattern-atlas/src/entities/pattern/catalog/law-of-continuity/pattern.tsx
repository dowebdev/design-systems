import { type Pattern } from "@/entities/pattern/model/pattern";

export const lawOfContinuityPattern: Pattern = {
  slug: "law-of-continuity",

  kind: "concept",
  name: "Law of Continuity",
  nameKo: "연속성의 법칙",
  aliases: [
    "구글 지도",
    "Google Maps",
    "노선도",
    "게슈탈트 연속성",
    "좋은 연속",
    "선 따라 읽기",
    "흐름",
    "gestalt continuity",
    "good continuation",
  ],
  category: "ux-laws",
  example: {
    service: "구글 지도",
    title: "교차점을 곧게 지나는 노선으로 같은 선 따라 읽기",
  },
  summary: "한 선 위에 놓인 것은 이어진 하나의 흐름으로 본다",
  description:
    "선이나 곡선을 따라 놓인 요소들을 하나로 이어진 흐름으로 보는 게슈탈트 원리입니다. 단계를 한 줄에 잇고 선으로 연결하면 순서를 설명하지 않아도 앞에서 뒤로 따라 읽습니다.",
  tags: ["UX 법칙", "게슈탈트"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/law-of-continuity/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/law-of-continuity/LawOfContinuityDemo").then(
      (m) => m.LawOfContinuityDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/law-of-continuity/LawOfContinuityThumbnail").then(
      (m) => m.LawOfContinuityThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/law-of-continuity/LawOfContinuityDemo.tsx?raw"),
};
