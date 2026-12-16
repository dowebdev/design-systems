import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const csvRowRepairPattern: Pattern = {
  slug: "csv-row-repair",
  name: "CSV Row Repair",
  nameKo: "CSV 오류 행 수정",
  aliases: [
    "CSV 오류 수정",
    "오류 행 재시도",
    "가져오기 오류",
    "partial import",
    "CSV import errors",
    "retry failed rows",
  ],
  category: "list-table",
  summary: "정상 행을 먼저 가져오고 오류 행만 수정해 다시 적용",
  description:
    "고객 CSV에서 연락처가 올바른 행을 먼저 가져옵니다. 오류가 난 행은 원래 줄 번호와 함께 남습니다. 값을 고쳐 다시 적용하면 수정한 행만 가져오고 완료 건수를 갱신합니다.",
  tags: [...BASE_TAGS, "CSV import", "Validation"],
  loadGuide: () => import("@/entities/pattern/catalog/csv-row-repair/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/csv-row-repair/CsvRowRepairDemo").then(
      (m) => m.CsvRowRepairDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/csv-row-repair/CsvRowRepairThumbnail").then(
      (m) => m.CsvRowRepairThumbnail,
    ),
  sources: [
    {
      fileName: "CsvRowRepair.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/csv-row-repair/CsvRowRepair.tsx?raw"),
    },
    {
      fileName: "CsvRowRepairDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/csv-row-repair/CsvRowRepairDemo.tsx?raw"),
    },
  ],
};
