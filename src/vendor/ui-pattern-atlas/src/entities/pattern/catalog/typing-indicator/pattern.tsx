import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const typingIndicatorPattern: Pattern = {
  slug: "typing-indicator",

  name: "Typing Indicator",
  nameKo: "입력 중 표시",
  aliases: ["입력 중", "타이핑 표시", "점 세 개", "작성 중", "is typing", "typing dots"],
  category: "messaging",
  summary: "상대가 답을 쓰는 동안 말풍선 안 점 세 개로 알림",
  description:
    "상대가 답장을 쓰는 동안 말풍선 안에서 점 세 개가 움직이는 패턴입니다. 답이 곧 온다는 것을 알려 다시 묻거나 창을 닫지 않게 하고, 답이 오면 바로 사라집니다.",
  tags: [...BASE_TAGS, "aria-live", "prefers-reduced-motion"],
  loadGuide: () => import("@/entities/pattern/catalog/typing-indicator/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/typing-indicator/TypingIndicatorDemo").then(
      (m) => m.TypingIndicatorDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/typing-indicator/TypingIndicatorThumbnail").then(
      (m) => m.TypingIndicatorThumbnail,
    ),
  sources: [
    {
      fileName: "TypingIndicator.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/typing-indicator/TypingIndicator.tsx?raw"),
    },
    {
      fileName: "TypingIndicatorDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/typing-indicator/TypingIndicatorDemo.tsx?raw"),
    },
  ],
};
