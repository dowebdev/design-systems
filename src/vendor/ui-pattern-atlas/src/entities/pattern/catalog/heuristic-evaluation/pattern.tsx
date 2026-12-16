import { type Pattern } from "@/entities/pattern/model/pattern";

export const heuristicEvaluationPattern: Pattern = {
  slug: "heuristic-evaluation",

  kind: "concept",
  name: "Heuristic Evaluation",
  nameKo: "휴리스틱 평가",
  aliases: [
    "전문가 평가",
    "사용성 점검",
    "휴리스틱 리뷰",
    "사용성 감사",
    "heuristic review",
    "UX audit",
  ],
  category: "ux-research",
  summary: "전문가가 사용성 원칙에 비춰 화면의 문제를 찾는 평가",
  description:
    "몇 명의 평가자가 닐슨의 10가지 휴리스틱 같은 원칙에 비춰 화면을 따로 점검하고, 찾은 문제를 원칙, 위치, 심각도와 함께 모으는 방법입니다. 사용자를 모으지 않고도 큰 문제를 빠르게 거를 수 있습니다.",
  tags: ["UX 리서치", "전문가 평가"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/heuristic-evaluation/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/heuristic-evaluation/HeuristicEvaluationDemo").then(
      (m) => m.HeuristicEvaluationDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/heuristic-evaluation/HeuristicEvaluationThumbnail").then(
      (m) => m.HeuristicEvaluationThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/heuristic-evaluation/HeuristicEvaluationDemo.tsx?raw"),
};
