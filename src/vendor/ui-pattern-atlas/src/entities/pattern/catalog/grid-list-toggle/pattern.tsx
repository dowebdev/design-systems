import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const gridListTogglePattern: Pattern = {
  slug: "grid-list-toggle",

  name: "Grid / List Toggle",
  nameKo: "보기 전환",
  aliases: [
    "격자 목록 전환",
    "그리드 리스트 전환",
    "보기 방식",
    "view switcher",
    "layout toggle",
    "view toggle",
  ],
  category: "list-table",
  summary: "같은 목록을 격자와 줄 목록으로 바꿔 보기",
  description:
    "같은 항목을 사진이 큰 격자와 정보가 한 줄씩 놓인 목록으로 바꿔 보게 하는 패턴입니다. 목록 위의 아이콘 버튼 두 개로 전환합니다.",
  tags: [...BASE_TAGS, "aria-pressed", "Toggle"],
  loadGuide: () => import("@/entities/pattern/catalog/grid-list-toggle/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/grid-list-toggle/GridListToggleDemo").then(
      (m) => m.GridListToggleDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/grid-list-toggle/GridListToggleThumbnail").then(
      (m) => m.GridListToggleThumbnail,
    ),
  sources: [
    {
      fileName: "ViewToggle.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/grid-list-toggle/ViewToggle.tsx?raw"),
    },
    {
      fileName: "GridListToggleDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/grid-list-toggle/GridListToggleDemo.tsx?raw"),
    },
  ],
};
