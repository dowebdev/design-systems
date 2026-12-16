import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const uploadQueuePattern: Pattern = {
  slug: "upload-queue",
  name: "Upload Queue",
  nameKo: "파일 업로드 대기열",
  aliases: [
    "업로드 일시정지",
    "이어서 전송",
    "업로드 재개",
    "업로드 목록",
    "업로드 진행 목록",
    "재시도",
    "upload queue",
    "upload list",
    "multi file upload progress",
  ],
  category: "special-input",
  summary: "파일별로 전송을 멈췄다 이어가고 실패한 파일만 재시도",
  description:
    "여러 파일을 전송할 때 각 파일의 진행률을 보여 줍니다. 한 파일을 일시정지해도 나머지는 계속 전송됩니다. 이어서 전송은 멈춘 지점부터 진행하고, 연결 오류가 난 파일은 해당 파일만 처음부터 다시 시도합니다.",
  tags: [...BASE_TAGS, "Progress", "Retry"],
  loadGuide: () => import("@/entities/pattern/catalog/upload-queue/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/upload-queue/UploadQueueDemo").then(
      (m) => m.UploadQueueDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/upload-queue/UploadQueueThumbnail").then(
      (m) => m.UploadQueueThumbnail,
    ),
  sources: [
    {
      fileName: "UploadQueue.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/upload-queue/UploadQueue.tsx?raw"),
    },
    {
      fileName: "UploadQueueDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/upload-queue/UploadQueueDemo.tsx?raw"),
    },
  ],
};
