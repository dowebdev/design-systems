import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const notificationDotPattern: Pattern = {
  slug: "notification-dot",

  name: "Notification Dot",
  nameKo: "알림 점",
  aliases: ["알림 닷", "빨간 점", "새 알림 표시", "red dot"],
  category: "indicator",
  summary: "새 알림이 있다는 점",
  description:
    "아이콘 위에 작은 점만 붙여 새 알림이 있다는 사실을 알리는 패턴입니다. 개수는 보여 주지 않으며, 알림을 열면 점이 사라집니다.",
  tags: [...BASE_TAGS, "aria-label", "Icon button"],
  loadGuide: () => import("@/entities/pattern/catalog/notification-dot/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/notification-dot/NotificationDotDemo").then(
      (m) => m.NotificationDotDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/notification-dot/NotificationDotThumbnail").then(
      (m) => m.NotificationDotThumbnail,
    ),
  sources: [
    {
      fileName: "NotificationDot.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/notification-dot/NotificationDot.tsx?raw"),
    },
    {
      fileName: "NotificationDotDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/notification-dot/NotificationDotDemo.tsx?raw"),
    },
  ],
};
