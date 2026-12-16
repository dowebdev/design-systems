import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const imageTrailPattern: Pattern = {
  slug: "image-trail",
  name: "Image Trail",
  nameKo: "이미지 트레일",
  aliases: ["이미지 잔상", "사진 자취", "mouse trail", "image trail effect"],
  category: "cursor",
  summary: "포인터가 지난 자리에 사진이 남음",
  description:
    "포인터가 움직인 길을 따라 사진이 하나씩 나타났다 사라지는 표현입니다. 작업물이 많다는 인상을 주는 장식이며, 사진을 고르는 방법은 따로 둡니다.",
  tags: [...BASE_TAGS, "Pointer events", "Keyframes"],
  loadGuide: () => import("@/entities/pattern/catalog/image-trail/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/image-trail/ImageTrailDemo").then((m) => m.ImageTrailDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/image-trail/ImageTrailThumbnail").then(
      (m) => m.ImageTrailThumbnail,
    ),
  sources: [
    {
      fileName: "ImageTrail.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/image-trail/ImageTrail.tsx?raw"),
    },
    {
      fileName: "ImageTrailDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/image-trail/ImageTrailDemo.tsx?raw"),
    },
  ],
};
