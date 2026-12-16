import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const activityFeedPattern: Pattern = {
  slug: "activity-feed",

  name: "Activity Feed",
  nameKo: "활동 피드",
  aliases: ["활동 기록", "활동 로그", "변경 기록", "activity stream", "audit log", "change log"],
  category: "list-table",
  summary: "누가 언제 무엇을 했는지 시간순으로 쌓은 기록",
  description:
    '팀원이 한 일을 "누가, 무엇을, 언제" 문장으로 최신순으로 쌓아 보여 주는 패턴입니다. 새 활동은 목록을 밀지 않고 버튼으로 알렸다가, 누르면 맨 위에 넣습니다.',
  tags: [...BASE_TAGS, "Ordered list", "Focus management"],
  loadGuide: () => import("@/entities/pattern/catalog/activity-feed/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/activity-feed/ActivityFeedDemo").then(
      (m) => m.ActivityFeedDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/activity-feed/ActivityFeedThumbnail").then(
      (m) => m.ActivityFeedThumbnail,
    ),
  sources: [
    {
      fileName: "ActivityFeed.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/activity-feed/ActivityFeed.tsx?raw"),
    },
    {
      fileName: "ActivityFeedDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/activity-feed/ActivityFeedDemo.tsx?raw"),
    },
  ],
};
