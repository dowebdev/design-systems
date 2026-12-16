import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const dataTablePattern: Pattern = {
  slug: "data-table",

  name: "Data Table",
  nameKo: "데이터 테이블",
  aliases: [
    "표",
    "정렬 표",
    "열 순서 변경",
    "열 위치 변경",
    "열 너비 조절",
    "열 너비 자동 맞춤",
    "컬럼 이동",
    "table",
    "sortable table",
  ],
  category: "list-table",
  summary: "열을 정렬하고 순서와 너비를 바꿔 지점별 매출 비교",
  description:
    "머리글을 누르면 해당 열을 기준으로 행이 정렬되고, 다시 누르면 방향이 바뀝니다. 머리글을 잡아 끌면 포인터를 따라 움직이며, 세로선이 나타난 자리에 놓으면 열 순서가 바뀝니다. 머리글 오른쪽 경계를 끌면 해당 열의 너비가 바뀌고, 경계를 두 번 누르면 가장 긴 내용에 맞춰집니다. 표 안에서 아래로 스크롤해도 머리글은 상단에 남습니다.",
  tags: [...BASE_TAGS, "aria-sort", "table"],
  loadGuide: () => import("@/entities/pattern/catalog/data-table/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/data-table/DataTableDemo").then((m) => m.DataTableDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/data-table/DataTableThumbnail").then(
      (m) => m.DataTableThumbnail,
    ),
  sources: [
    {
      fileName: "DataTable.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/data-table/DataTable.tsx?raw"),
    },
    {
      fileName: "DataTableDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/data-table/DataTableDemo.tsx?raw"),
    },
  ],
};
