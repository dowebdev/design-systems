import { type Pattern } from "@/entities/pattern/model/pattern";

export const firstClickTestPattern: Pattern = {
  slug: "first-click-test",

  kind: "concept",
  name: "First-Click Test",
  nameKo: "퍼스트 클릭 테스트",
  aliases: [
    "첫 클릭 테스트",
    "첫 클릭 분석",
    "클릭 테스트",
    "메뉴 찾기 테스트",
    "first click testing",
    "click test",
  ],
  category: "ux-research",
  summary: "과제를 주고 처음 누른 곳이 어디인지 기록하는 조사",
  description:
    "'주문을 취소해 보세요' 같은 과제를 주고 참가자가 처음 누른 곳을 기록하는 조사입니다. 첫 클릭이 맞으면 과제를 끝낼 가능성이 크게 높아지므로, 메뉴 이름과 배치를 빠르게 확인할 수 있습니다.",
  tags: ["UX 리서치", "정량 조사"],
  loadGuide: () => import("@/entities/pattern/catalog/first-click-test/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/first-click-test/FirstClickTestDemo").then(
      (m) => m.FirstClickTestDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/first-click-test/FirstClickTestThumbnail").then(
      (m) => m.FirstClickTestThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/first-click-test/FirstClickTestDemo.tsx?raw"),
};
