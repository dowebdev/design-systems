import { type Pattern } from "@/entities/pattern/model/pattern";

export const commitmentConsistencyPattern: Pattern = {
  slug: "commitment-consistency",

  kind: "concept",
  name: "Commitment and Consistency",
  nameKo: "약속과 일관성",
  aliases: [
    "카카오뱅크",
    "KakaoBank",
    "일관성의 원칙",
    "작은 약속",
    "문간에 발 들여놓기",
    "단계적 요청",
    "foot in the door",
    "commitment",
  ],
  category: "habit-motivation",
  example: {
    service: "카카오뱅크",
    title: "작은 금액으로 시작해 매주 늘리는 26주 적금",
  },
  summary: "작은 약속을 지킨 사람은 다음 약속도 지키려 한다",
  description:
    "한 번 약속하거나 스스로 정한 일을 계속 지키려는 경향입니다. 처음에는 작게 약속하게 하고 지킨 뒤에 조금씩 키우면, 큰 목표를 한 번에 내밀 때보다 오래 이어 갑니다.",
  tags: ["습관과 동기", "UX 심리"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/commitment-consistency/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/commitment-consistency/CommitmentConsistencyDemo").then(
      (m) => m.CommitmentConsistencyDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/commitment-consistency/CommitmentConsistencyThumbnail").then(
      (m) => m.CommitmentConsistencyThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/commitment-consistency/CommitmentConsistencyDemo.tsx?raw"),
};
