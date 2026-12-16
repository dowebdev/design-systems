import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const downloadButtonPattern: Pattern = {
  slug: "download-button",

  name: "Download Button",
  nameKo: "다운로드 버튼",
  aliases: ["다운로드", "내려받기", "파일 받기", "download link"],
  category: "button",
  summary: "기기에 파일을 내려받기",
  description:
    "파일을 기기에 내려받는 버튼에 형식과 크기를 함께 적는 패턴입니다. 누르기 전에 무엇을 받는지 알 수 있고, 앱 안에 보관하는 저장과 구분됩니다.",
  tags: [...BASE_TAGS, "download", "Link"],
  loadGuide: () => import("@/entities/pattern/catalog/download-button/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/download-button/DownloadButtonDemo").then(
      (m) => m.DownloadButtonDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/download-button/DownloadButtonThumbnail").then(
      (m) => m.DownloadButtonThumbnail,
    ),
  sources: [
    {
      fileName: "DownloadButton.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/download-button/DownloadButton.tsx?raw"),
    },
    {
      fileName: "DownloadButtonDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/download-button/DownloadButtonDemo.tsx?raw"),
    },
  ],
};
