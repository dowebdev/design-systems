import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const messageGroupingPattern: Pattern = {
  slug: "message-grouping",

  name: "Message Grouping",
  nameKo: "말풍선 묶음",
  aliases: [
    "메시지 묶음",
    "날짜 구분선",
    "연속 메시지",
    "채팅 말풍선",
    "chat bubbles",
    "message clustering",
  ],
  category: "messaging",
  summary: "같은 사람이 같은 분에 보낸 말풍선을 묶고 날짜로 나눔",
  description:
    "같은 사람이 같은 분에 보낸 메시지를 하나로 묶어 이름은 위에 한 번, 시간은 마지막 말풍선 옆에 한 번만 보여 주는 패턴입니다. 날짜가 바뀌면 구분선을 넣습니다.",
  tags: [...BASE_TAGS, "role=log", "sr-only"],
  loadGuide: () => import("@/entities/pattern/catalog/message-grouping/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/message-grouping/MessageGroupingDemo").then(
      (m) => m.MessageGroupingDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/message-grouping/MessageGroupingThumbnail").then(
      (m) => m.MessageGroupingThumbnail,
    ),
  sources: [
    {
      fileName: "MessageThread.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/message-grouping/MessageThread.tsx?raw"),
    },
    {
      fileName: "MessageGroupingDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/message-grouping/MessageGroupingDemo.tsx?raw"),
    },
  ],
};
