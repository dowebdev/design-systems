import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const unreadCountPattern: Pattern = {
  slug: "unread-count",

  name: "Unread Count",
  nameKo: "안 읽은 사람 수",
  aliases: ["읽음 표시", "안 읽음 숫자", "읽음 확인", "숫자 1", "read receipts", "unread counter"],
  category: "messaging",
  summary: "단체 대화에서 내 메시지를 아직 안 읽은 사람 수",
  description:
    "단체 대화방에서 메시지 옆에 아직 읽지 않은 사람 수를 작게 보여 주는 패턴입니다. 사람이 들어와 읽을 때마다 숫자가 줄고, 모두 읽으면 사라집니다.",
  tags: [...BASE_TAGS, "sr-only", "Chat"],
  loadGuide: () => import("@/entities/pattern/catalog/unread-count/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/unread-count/UnreadCountDemo").then(
      (m) => m.UnreadCountDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/unread-count/UnreadCountThumbnail").then(
      (m) => m.UnreadCountThumbnail,
    ),
  sources: [
    {
      fileName: "UnreadCount.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/unread-count/UnreadCount.tsx?raw"),
    },
    {
      fileName: "UnreadCountDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/unread-count/UnreadCountDemo.tsx?raw"),
    },
  ],
};
