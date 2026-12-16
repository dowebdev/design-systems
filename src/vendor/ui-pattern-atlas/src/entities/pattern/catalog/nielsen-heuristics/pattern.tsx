import { type Pattern } from "@/entities/pattern/model/pattern";

export const nielsenHeuristicsPattern: Pattern = {
  slug: "nielsen-heuristics",

  kind: "concept",
  name: "Nielsen's 10 Heuristics",
  nameKo: "닐슨의 10가지 휴리스틱",
  aliases: [
    "지메일",
    "Gmail",
    "닐슨 휴리스틱",
    "사용성 원칙 10가지",
    "사용성 휴리스틱",
    "시스템 상태 보여 주기",
    "usability heuristics",
    "Jakob Nielsen",
  ],
  category: "ux-laws",
  example: {
    service: "지메일",
    title: "보낸 직후 실행취소로 되돌리기",
  },
  summary: "화면을 점검하는 10가지 사용성 원칙",
  description:
    "야콥 닐슨이 정리한 10가지 사용성 원칙입니다. 시스템 상태 보여 주기, 실제 세계와 맞는 말 쓰기, 사용자에게 통제권 주기, 일관성, 오류 예방 같은 기준으로 화면의 문제를 빠르게 찾습니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/nielsen-heuristics/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/nielsen-heuristics/NielsenHeuristicsDemo").then(
      (m) => m.NielsenHeuristicsDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/nielsen-heuristics/NielsenHeuristicsThumbnail").then(
      (m) => m.NielsenHeuristicsThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/nielsen-heuristics/NielsenHeuristicsDemo.tsx?raw"),
};
