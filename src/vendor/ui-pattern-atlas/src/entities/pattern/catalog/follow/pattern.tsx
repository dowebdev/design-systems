import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const followPattern: Pattern = {
  slug: "follow",

  name: "Follow",
  nameKo: "팔로우",
  aliases: ["팔로잉", "구독", "팔로우 버튼", "follow button"],
  category: "reaction-share",
  summary: "계정의 새 글을 피드에서 받기",
  description:
    '사람이나 가게의 새 글을 내 피드에서 계속 받아 보는 버튼입니다. 누르면 "팔로잉"으로 바뀌어 지금 상태를 보여 주고, 다시 누르면 취소됩니다.',
  tags: [...BASE_TAGS, "Toggle", "Social"],
  loadGuide: () => import("@/entities/pattern/catalog/follow/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/follow/FollowButtonDemo").then((m) => m.FollowButtonDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/follow/FollowButtonThumbnail").then(
      (m) => m.FollowButtonThumbnail,
    ),
  sources: [
    {
      fileName: "FollowButton.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/follow/FollowButton.tsx?raw"),
    },
    {
      fileName: "FollowButtonDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/follow/FollowButtonDemo.tsx?raw"),
    },
  ],
};
