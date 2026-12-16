import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const pinnedMessagePattern: Pattern = {
  slug: "pinned-message",

  name: "Pinned Message",
  nameKo: "공지 고정",
  aliases: ["메시지 고정", "고정 메시지", "공지", "상단 고정", "pin message", "announcement"],
  category: "messaging",
  summary: "중요한 메시지를 대화 위에 걸어 두고 누르면 원래 위치로 이동",
  description:
    "모임 시간 같은 중요한 메시지를 대화방 위에 공지로 걸어 두는 패턴입니다. 대화가 길어져도 계속 보이고, 누르면 원래 메시지로 이동하며, 필요 없으면 고정을 풉니다.",
  tags: [...BASE_TAGS, "aria-pressed", "Chat"],
  loadGuide: () => import("@/entities/pattern/catalog/pinned-message/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/pinned-message/PinnedMessageDemo").then(
      (m) => m.PinnedMessageDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/pinned-message/PinnedMessageThumbnail").then(
      (m) => m.PinnedMessageThumbnail,
    ),
  sources: [
    {
      fileName: "PinnedBanner.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/pinned-message/PinnedBanner.tsx?raw"),
    },
    {
      fileName: "PinnedMessageDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/pinned-message/PinnedMessageDemo.tsx?raw"),
    },
  ],
};
