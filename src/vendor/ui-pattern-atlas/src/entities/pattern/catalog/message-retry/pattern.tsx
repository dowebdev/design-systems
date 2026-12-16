import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const messageRetryPattern: Pattern = {
  slug: "message-retry",

  name: "Message Retry",
  nameKo: "전송 실패와 재전송",
  aliases: ["전송 실패", "재전송", "다시 보내기", "메시지 실패", "failed message", "resend"],
  category: "messaging",
  summary: "보내지 못한 메시지를 표시하고 그대로 다시 보냄",
  description:
    '연결이 끊겨 보내지 못한 메시지를 빨간 표시와 "전송 실패"로 알리고, 그 자리에서 재전송하거나 삭제하게 하는 패턴입니다. 쓴 글이 말없이 사라지지 않습니다.',
  tags: [...BASE_TAGS, "role=img", "Chat"],
  loadGuide: () => import("@/entities/pattern/catalog/message-retry/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/message-retry/MessageRetryDemo").then(
      (m) => m.MessageRetryDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/message-retry/MessageRetryThumbnail").then(
      (m) => m.MessageRetryThumbnail,
    ),
  sources: [
    {
      fileName: "OutgoingMessage.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/message-retry/OutgoingMessage.tsx?raw"),
    },
    {
      fileName: "MessageRetryDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/message-retry/MessageRetryDemo.tsx?raw"),
    },
  ],
};
