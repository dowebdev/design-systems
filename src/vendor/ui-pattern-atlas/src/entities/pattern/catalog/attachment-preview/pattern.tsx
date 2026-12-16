import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";
export const attachmentPreviewPattern: Pattern = {
  slug: "attachment-preview",
  name: "Attachment Preview",
  nameKo: "첨부 문서 미리보기",
  aliases: ["첨부 미리보기", "파일 미리보기", "PDF 미리보기", "견적서 확인"],
  category: "special-input",
  summary: "보내기 전에 첨부 문서의 첫 페이지를 확인하고 교체",
  description:
    "이름이 비슷한 문서의 첫 페이지를 확인하고, 다른 버전을 선택한 뒤 현재 보이는 파일을 보냅니다.",
  tags: [...BASE_TAGS, "Attachment Preview"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/attachment-preview/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/attachment-preview/AttachmentPreviewDemo").then(
      (m) => m.AttachmentPreviewDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/attachment-preview/AttachmentPreviewThumbnail").then(
      (m) => m.AttachmentPreviewThumbnail,
    ),
  sources: [
    {
      fileName: "AttachmentPreview.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/attachment-preview/AttachmentPreview.tsx?raw"),
    },
    {
      fileName: "AttachmentPreviewDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/attachment-preview/AttachmentPreviewDemo.tsx?raw"),
    },
  ],
};
