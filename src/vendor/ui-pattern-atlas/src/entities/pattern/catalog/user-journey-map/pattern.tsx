import { type Pattern } from "@/entities/pattern/model/pattern";

export const userJourneyMapPattern: Pattern = {
  slug: "user-journey-map",

  kind: "concept",
  name: "User Journey Map",
  nameKo: "사용자 여정 지도",
  aliases: [
    "고객 여정 지도",
    "여정 지도",
    "저니 맵",
    "경험 지도",
    "customer journey map",
    "journey map",
  ],
  category: "ux-research",
  summary: "사용자가 거치는 단계마다 한 일, 느낌, 불편을 한 장에 그린 지도",
  description:
    "사용자가 목표를 이루기까지 거치는 단계를 순서대로 놓고, 단계마다 한 일과 느낌, 불편을 적은 지도입니다. 화면 순서만 적은 흐름도와 달리 어디서 왜 막히는지가 드러납니다.",
  tags: ["UX 리서치", "정성 조사"],
  loadGuide: () => import("@/entities/pattern/catalog/user-journey-map/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/user-journey-map/UserJourneyMapDemo").then(
      (m) => m.UserJourneyMapDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/user-journey-map/UserJourneyMapThumbnail").then(
      (m) => m.UserJourneyMapThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/user-journey-map/UserJourneyMapDemo.tsx?raw"),
};
