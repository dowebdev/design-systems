import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const recentlyViewedPattern: Pattern = {
  slug: "recently-viewed",

  name: "Recently Viewed",
  nameKo: "최근 본 항목",
  aliases: ["최근 본 상품", "열람 기록", "recent items", "viewing history"],
  category: "search-discovery",
  summary: "열어 본 항목을 자동으로 모음",
  description:
    "열어 본 상품이나 글을 자동으로 모아 다시 찾아가게 하는 패턴입니다. 마지막에 본 것이 앞에 오고, 같은 항목을 다시 보면 맨 앞으로 옮깁니다. 기록은 지울 수 있어야 합니다.",
  tags: [...BASE_TAGS, "List", "Privacy"],
  loadGuide: () => import("@/entities/pattern/catalog/recently-viewed/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/recently-viewed/RecentlyViewedDemo").then(
      (m) => m.RecentlyViewedDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/recently-viewed/RecentlyViewedThumbnail").then(
      (m) => m.RecentlyViewedThumbnail,
    ),
  sources: [
    {
      fileName: "RecentlyViewed.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/recently-viewed/RecentlyViewed.tsx?raw"),
    },
    {
      fileName: "RecentlyViewedDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/recently-viewed/RecentlyViewedDemo.tsx?raw"),
    },
  ],
};
