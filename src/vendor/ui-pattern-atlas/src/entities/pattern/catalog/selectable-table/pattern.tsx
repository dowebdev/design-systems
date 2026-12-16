import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const selectableTablePattern: Pattern = {
  slug: "selectable-table",

  name: "Selectable Table",
  nameKo: "선택 테이블",
  aliases: [
    "검색 결과 전체 선택",
    "페이지 전체 선택",
    "체크박스 표",
    "일괄 작업",
    "bulk actions",
    "row selection",
  ],
  category: "list-table",
  summary: "현재 페이지에서 검색 결과 전체로 선택 범위를 넓혀 일괄 보관",
  description:
    "머리글 체크박스는 현재 페이지의 주문을 선택합니다. 검색 결과 전체로 선택을 넓힌 뒤 개별 주문을 제외할 수 있습니다. 보관하기를 누르면 선택한 주문만 목록에서 빠집니다.",
  tags: [...BASE_TAGS, "Checkbox", "aria-live"],
  loadGuide: () => import("@/entities/pattern/catalog/selectable-table/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/selectable-table/SelectableTableDemo").then(
      (m) => m.SelectableTableDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/selectable-table/SelectableTableThumbnail").then(
      (m) => m.SelectableTableThumbnail,
    ),
  sources: [
    {
      fileName: "SelectableTable.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/selectable-table/SelectableTable.tsx?raw"),
    },
    {
      fileName: "SelectableTableDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/selectable-table/SelectableTableDemo.tsx?raw"),
    },
  ],
};
