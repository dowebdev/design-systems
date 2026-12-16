import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";
export const columnChooserPattern: Pattern = {
  slug: "column-chooser",
  name: "Column Chooser",
  nameKo: "표시할 열 선택",
  aliases: ["열 표시", "열 숨기기", "컬럼 선택", "열 설정"],
  category: "list-table",
  summary: "주문 목록에서 필요한 열만 표시하고 기본값 복원",
  description:
    "행을 식별하는 주문 번호를 유지하면서 금액, 택배사, 송장 번호 열을 개별적으로 숨기거나 다시 표시합니다.",
  tags: [...BASE_TAGS, "Column Chooser"],
  loadGuide: () => import("@/entities/pattern/catalog/column-chooser/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/column-chooser/ColumnChooserDemo").then(
      (m) => m.ColumnChooserDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/column-chooser/ColumnChooserThumbnail").then(
      (m) => m.ColumnChooserThumbnail,
    ),
  sources: [
    {
      fileName: "ColumnChooser.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/column-chooser/ColumnChooser.tsx?raw"),
    },
    {
      fileName: "ColumnChooserDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/column-chooser/ColumnChooserDemo.tsx?raw"),
    },
  ],
};
