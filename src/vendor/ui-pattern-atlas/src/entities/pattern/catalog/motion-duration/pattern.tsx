import { type Pattern } from "@/entities/pattern/model/pattern";

export const motionDurationPattern: Pattern = {
  slug: "motion-duration",

  kind: "concept",
  name: "Motion Duration",
  nameKo: "모션 지속 시간",
  aliases: [
    "애니메이션 길이",
    "전환 시간",
    "모션 토큰",
    "duration",
    "animation duration",
    "easing",
  ],
  category: "foundations",
  summary: "움직이는 거리와 크기에 맞춰 애니메이션 길이를 정한다",
  description:
    "애니메이션이 몇 밀리초 동안 움직일지 정하는 기초입니다. 색이 바뀌는 작은 변화는 짧게, 화면 전체가 바뀌는 큰 전환은 조금 길게 두면 빠르면서도 무엇이 바뀌었는지 따라갈 수 있습니다.",
  tags: ["디자인 기초", "Motion"],
  loadGuide: () => import("@/entities/pattern/catalog/motion-duration/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/motion-duration/MotionDurationDemo").then(
      (m) => m.MotionDurationDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/motion-duration/MotionDurationThumbnail").then(
      (m) => m.MotionDurationThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/motion-duration/MotionDurationDemo.tsx?raw"),
};
