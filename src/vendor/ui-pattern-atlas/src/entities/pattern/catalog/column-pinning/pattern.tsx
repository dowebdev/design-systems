import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";
export const columnPinningPattern: Pattern = {
  slug: "column-pinning",
  name: "Column Pinning",
  nameKo: "열 고정",
  aliases: ["틀 고정", "고정 열", "컬럼 고정", "첫 열 고정"],
  category: "list-table",
  summary: "가로로 넘겨도 지점 이름을 같은 자리에 유지",
  description:
    "넓은 표에서 기준 열을 고정한 뒤 가로로 스크롤해 멀리 떨어진 값도 어느 행에 속하는지 확인합니다.",
  tags: [...BASE_TAGS, "Column Pinning"],
  loadGuide: () => import("@/entities/pattern/catalog/column-pinning/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/column-pinning/ColumnPinningDemo").then(
      (m) => m.ColumnPinningDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/column-pinning/ColumnPinningThumbnail").then(
      (m) => m.ColumnPinningThumbnail,
    ),
  sources: [
    {
      fileName: "ColumnPinning.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/column-pinning/ColumnPinning.tsx?raw"),
    },
    {
      fileName: "ColumnPinningDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/column-pinning/ColumnPinningDemo.tsx?raw"),
    },
  ],
};
