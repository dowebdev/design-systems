import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const pasteCellRangePattern: Pattern = {
  slug: "paste-cell-range",
  name: "Paste Cell Range",
  nameKo: "여러 셀 붙여넣기",
  aliases: [
    "범위 붙여넣기",
    "표 붙여넣기",
    "엑셀 복사 붙여넣기",
    "paste a range",
    "spreadsheet paste",
    "paste multiple cells",
  ],
  category: "list-table",
  summary: "시작 셀에 여러 행과 열을 붙여넣고 적용할 범위를 확인",
  description:
    "매장별 수량 표의 시작 셀을 선택한 뒤 스프레드시트에서 복사한 값을 붙여넣습니다. 예시 데이터로도 시험할 수 있습니다. 강조된 범위와 값을 확인하고 적용하거나 취소하며, 적용한 뒤에는 직전 범위의 값을 복원할 수 있습니다.",
  tags: [...BASE_TAGS, "Clipboard", "Spreadsheet"],
  loadGuide: () => import("@/entities/pattern/catalog/paste-cell-range/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/paste-cell-range/PasteCellRangeDemo").then(
      (m) => m.PasteCellRangeDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/paste-cell-range/PasteCellRangeThumbnail").then(
      (m) => m.PasteCellRangeThumbnail,
    ),
  sources: [
    {
      fileName: "PasteCellRange.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/paste-cell-range/PasteCellRange.tsx?raw"),
    },
    {
      fileName: "PasteCellRangeDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/paste-cell-range/PasteCellRangeDemo.tsx?raw"),
    },
  ],
};
