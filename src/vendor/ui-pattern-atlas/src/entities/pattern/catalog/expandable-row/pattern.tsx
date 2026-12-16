import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const expandableRowPattern: Pattern = {
  slug: "expandable-row",

  name: "Expandable Row",
  nameKo: "행 펼치기",
  aliases: ["펼치는 행", "행 확장", "상세 행", "row expansion", "expandable table", "nested row"],
  category: "list-table",
  summary: "표의 한 행을 펼쳐 세부 내용을 아래에 표시",
  description:
    "표의 행 앞에 펼침 버튼을 두고, 누르면 그 행 바로 아래에 세부 내용을 여는 패턴입니다. 표의 열은 그대로 두고 필요한 행만 자세히 봅니다.",
  tags: [...BASE_TAGS, "table", "aria-expanded"],
  loadGuide: () => import("@/entities/pattern/catalog/expandable-row/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/expandable-row/ExpandableRowDemo").then(
      (m) => m.ExpandableRowDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/expandable-row/ExpandableRowThumbnail").then(
      (m) => m.ExpandableRowThumbnail,
    ),
  sources: [
    {
      fileName: "ExpandableTable.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/expandable-row/ExpandableTable.tsx?raw"),
    },
    {
      fileName: "ExpandableRowDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/expandable-row/ExpandableRowDemo.tsx?raw"),
    },
  ],
};
