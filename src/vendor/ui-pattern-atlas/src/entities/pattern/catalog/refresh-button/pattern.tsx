import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const refreshButtonPattern: Pattern = {
  slug: "refresh-button",

  name: "Refresh Button",
  nameKo: "새로고침 버튼",
  aliases: ["새로고침", "다시 불러오기", "동기화 버튼", "reload"],
  category: "button",
  summary: "최신 내용을 다시 가져오기",
  description:
    "화면을 벗어나지 않고 최신 내용을 다시 가져오는 패턴입니다. 불러오는 동안에도 지금 내용을 남겨 두고, 끝나면 방금 업데이트했다고 알립니다.",
  tags: [...BASE_TAGS, "aria-busy", "Async"],
  loadGuide: () => import("@/entities/pattern/catalog/refresh-button/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/refresh-button/RefreshButtonDemo").then(
      (m) => m.RefreshButtonDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/refresh-button/RefreshButtonThumbnail").then(
      (m) => m.RefreshButtonThumbnail,
    ),
  sources: [
    {
      fileName: "RefreshButton.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/refresh-button/RefreshButton.tsx?raw"),
    },
    {
      fileName: "RefreshButtonDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/refresh-button/RefreshButtonDemo.tsx?raw"),
    },
  ],
};
