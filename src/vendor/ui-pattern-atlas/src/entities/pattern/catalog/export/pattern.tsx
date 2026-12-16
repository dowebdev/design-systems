import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const exportPattern: Pattern = {
  slug: "export",

  name: "Export",
  nameKo: "내보내기",
  aliases: ["파일로 내보내기", "엑셀로 받기", "CSV 내보내기", "export data"],
  category: "reaction-share",
  summary: "내용을 골라 둔 형식의 파일로 만들기",
  description:
    "화면의 내용을 CSV나 PDF 같은 파일로 바꿔 꺼내는 패턴입니다. 어떤 범위를 어떤 형식으로 만들지 먼저 보여 주고, 만든 파일의 이름을 알려 줍니다.",
  tags: [...BASE_TAGS, "radio", "File"],
  loadGuide: () => import("@/entities/pattern/catalog/export/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/export/ExportPanelDemo").then((m) => m.ExportPanelDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/export/ExportPanelThumbnail").then(
      (m) => m.ExportPanelThumbnail,
    ),
  sources: [
    {
      fileName: "ExportPanel.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/export/ExportPanel.tsx?raw"),
    },
    {
      fileName: "ExportPanelDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/export/ExportPanelDemo.tsx?raw"),
    },
  ],
};
