import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const pauseSubscriptionPattern: Pattern = {
  slug: "pause-subscription",

  name: "Pause Subscription",
  nameKo: "구독 일시정지",
  aliases: [
    "구독 멈추기",
    "구독 일시 중지",
    "결제 멈춤",
    "구독 보류",
    "pause membership",
    "skip a month",
  ],
  category: "leave-return",
  summary: "해지 대신 1~3개월 멈추고 다시 시작할 날짜를 미리 보여 줌",
  description:
    "구독을 끝내는 대신 정해진 기간만 멈추는 선택지입니다. 기간마다 결제가 다시 시작되는 날짜를 함께 보여 주고, 멈춘 뒤에는 그 날짜와 지금 바로 다시 시작하는 버튼을 남깁니다.",
  tags: [...BASE_TAGS, "fieldset", "radio"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/pause-subscription/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/pause-subscription/PauseSubscriptionDemo").then(
      (m) => m.PauseSubscriptionDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/pause-subscription/PauseSubscriptionThumbnail").then(
      (m) => m.PauseSubscriptionThumbnail,
    ),
  sources: [
    {
      fileName: "PauseSubscription.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/pause-subscription/PauseSubscription.tsx?raw"),
    },
    {
      fileName: "PauseSubscriptionDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/pause-subscription/PauseSubscriptionDemo.tsx?raw"),
    },
  ],
};
