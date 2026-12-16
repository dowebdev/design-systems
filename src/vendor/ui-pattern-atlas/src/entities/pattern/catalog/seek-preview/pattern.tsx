import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const seekPreviewPattern: Pattern = {
  slug: "seek-preview",

  name: "Seek Preview",
  nameKo: "탐색 미리보기",
  aliases: [
    "재생 위치 미리보기",
    "썸네일 미리보기",
    "챕터 미리보기",
    "스크러빙",
    "scrubbing preview",
    "timeline preview",
  ],
  category: "media",
  summary: "재생 위치 막대 위에서 건너뛸 장면과 챕터를 미리 보여 줌",
  description:
    "재생 위치 막대 위에 포인터를 올리거나 끌면 그 지점의 장면, 챕터 이름, 시간을 말풍선으로 보여 주는 패턴입니다. 누르기 전에 어디로 갈지 확인할 수 있습니다.",
  tags: [...BASE_TAGS, "input range", "Pointer Events"],
  loadGuide: () => import("@/entities/pattern/catalog/seek-preview/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/seek-preview/SeekPreviewDemo").then(
      (m) => m.SeekPreviewDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/seek-preview/SeekPreviewThumbnail").then(
      (m) => m.SeekPreviewThumbnail,
    ),
  sources: [
    {
      fileName: "SeekPreview.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/seek-preview/SeekPreview.tsx?raw"),
    },
    {
      fileName: "SeekPreviewDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/seek-preview/SeekPreviewDemo.tsx?raw"),
    },
  ],
};
