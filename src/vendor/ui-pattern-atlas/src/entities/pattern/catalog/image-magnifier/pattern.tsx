import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const imageMagnifierPattern: Pattern = {
  slug: "image-magnifier",
  name: "Image Magnifier",
  nameKo: "이미지 매그니파이어",
  aliases: ["이미지 확대경", "돋보기", "상품 확대", "image zoom", "loupe"],
  category: "card-gallery",
  summary: "포인터 아래 부분만 둥글게 확대",
  description:
    "사진 위에서 포인터가 가리키는 부분만 둥근 렌즈 안에 확대해 보여 주는 패턴입니다. 전체 사진을 그대로 두고 라벨이나 질감 같은 세부를 살필 수 있습니다.",
  tags: [...BASE_TAGS, "Container queries", "Keyboard"],
  loadGuide: () => import("@/entities/pattern/catalog/image-magnifier/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/image-magnifier/ImageMagnifierDemo").then(
      (m) => m.ImageMagnifierDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/image-magnifier/ImageMagnifierThumbnail").then(
      (m) => m.ImageMagnifierThumbnail,
    ),
  sources: [
    {
      fileName: "ImageMagnifier.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/image-magnifier/ImageMagnifier.tsx?raw"),
    },
    {
      fileName: "ImageMagnifierDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/image-magnifier/ImageMagnifierDemo.tsx?raw"),
    },
  ],
};
