import { type Pattern } from "@/entities/pattern/model/pattern";

export const parkinsonsLawPattern: Pattern = {
  slug: "parkinsons-law",

  kind: "concept",
  name: "Parkinson's Law",
  nameKo: "파킨슨의 법칙",
  aliases: [
    "작업 시간 팽창",
    "타임박스",
    "기본 일정 길이",
    "구글 캘린더",
    "Google Calendar",
    "parkinsons law",
    "time boxing UX",
  ],
  category: "ux-laws",
  example: {
    service: "구글 캘린더",
    title: "기본 일정 길이를 60분에서 30분으로 줄이기",
  },
  summary: "작업은 완료하기 위해 주어진 시간만큼 끝없이 늘어난다",
  description:
    "시간이나 범위 상한이 넉넉히 열려 있으면 같은 일도 불필요한 다듬기와 논의로 주어진 시간을 다 채우게 됩니다. 현실적인 타임박스와 명확한 작업 범위를 설정하면 핵심에 집중해 훨씬 빠르게 마칠 수 있습니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/parkinsons-law/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/parkinsons-law/ParkinsonsLawDemo").then(
      (m) => m.ParkinsonsLawDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/parkinsons-law/ParkinsonsLawThumbnail").then(
      (m) => m.ParkinsonsLawThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/parkinsons-law/ParkinsonsLawDemo.tsx?raw"),
};
