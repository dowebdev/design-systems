import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";
export const savedViewsPattern: Pattern = {
  slug: "saved-views",
  name: "Saved Views",
  nameKo: "저장된 필터 보기",
  aliases: ["필터 저장", "보기 저장", "필터 프리셋", "검색 조건 저장"],
  category: "search-discovery",
  summary: "필터와 정렬을 이름 붙여 저장하고 다시 적용",
  description:
    "자주 쓰는 주문 조건과 정렬에 이름을 붙여 두고, 다음 방문에 저장한 보기를 눌러 같은 조건을 적용합니다.",
  tags: [...BASE_TAGS, "Saved Views"],
  loadGuide: () => import("@/entities/pattern/catalog/saved-views/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/saved-views/SavedViewsDemo").then((m) => m.SavedViewsDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/saved-views/SavedViewsThumbnail").then(
      (m) => m.SavedViewsThumbnail,
    ),
  sources: [
    {
      fileName: "SavedViews.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/saved-views/SavedViews.tsx?raw"),
    },
    {
      fileName: "SavedViewsDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/saved-views/SavedViewsDemo.tsx?raw"),
    },
  ],
};
