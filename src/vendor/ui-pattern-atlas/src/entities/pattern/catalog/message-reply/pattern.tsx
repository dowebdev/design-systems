import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const messageReplyPattern: Pattern = {
  slug: "message-reply",

  name: "Message Reply",
  nameKo: "메시지 답장",
  aliases: ["답장", "인용 답장", "메시지 인용", "스와이프 답장", "quote reply", "reply to message"],
  category: "messaging",
  summary: "특정 메시지를 인용해 답하고 인용을 눌러 원래 메시지로 이동",
  description:
    "대화 중 특정 메시지를 골라 인용한 채 답하는 패턴입니다. 입력칸 위에 무엇에 답하는지 보여 주고, 보낸 말풍선의 인용을 누르면 원래 메시지로 이동합니다.",
  tags: [...BASE_TAGS, "focus management", "Chat"],
  loadGuide: () => import("@/entities/pattern/catalog/message-reply/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/message-reply/MessageReplyDemo").then(
      (m) => m.MessageReplyDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/message-reply/MessageReplyThumbnail").then(
      (m) => m.MessageReplyThumbnail,
    ),
  sources: [
    {
      fileName: "MessageReply.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/message-reply/MessageReply.tsx?raw"),
    },
    {
      fileName: "MessageReplyDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/message-reply/MessageReplyDemo.tsx?raw"),
    },
  ],
};
