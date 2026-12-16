import { type Pattern } from "@/entities/pattern/model/pattern";

export const constraintsPattern: Pattern = {
  slug: "constraints",

  kind: "concept",
  name: "Constraints",
  nameKo: "제약",
  aliases: [
    "에어비앤비",
    "Airbnb",
    "제약 조건",
    "실수 방지",
    "입력 제한",
    "노먼",
    "error prevention",
    "forcing function",
  ],
  category: "ux-laws",
  example: {
    service: "에어비앤비",
    title: "예약할 수 없는 날짜는 달력에서 막기",
  },
  summary: "틀릴 수 있는 선택을 처음부터 막아 실수를 줄인다",
  description:
    "할 수 있는 일의 범위를 줄여 실수를 미리 막는 원리입니다. 틀린 값을 받고 나서 고치게 하는 대신, 고를 수 없는 값은 처음부터 고를 수 없게 둡니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/constraints/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/constraints/ConstraintsDemo").then((m) => m.ConstraintsDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/constraints/ConstraintsThumbnail").then(
      (m) => m.ConstraintsThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/constraints/ConstraintsDemo.tsx?raw"),
};
