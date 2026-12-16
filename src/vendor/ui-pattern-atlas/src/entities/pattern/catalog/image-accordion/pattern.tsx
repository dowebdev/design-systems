import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const imageAccordionPattern: Pattern = {
  slug: "image-accordion",
  name: "Image Accordion",
  nameKo: "이미지 아코디언",
  aliases: ["확장 갤러리", "펼쳐지는 이미지", "expanding gallery", "accordion gallery"],
  category: "card-gallery",
  summary: "가리킨 사진만 넓게 펼쳐지는 가로 묶음",
  description:
    "좁은 사진 여러 장을 나란히 두고 가리키거나 누른 한 장만 넓게 펼치는 패턴입니다. 좁은 공간에서도 전체 항목 수를 보여 주고 하나씩 자세히 볼 수 있습니다.",
  tags: [...BASE_TAGS, "flex-grow", "aria-expanded"],
  loadGuide: () => import("@/entities/pattern/catalog/image-accordion/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/image-accordion/ImageAccordionDemo").then(
      (m) => m.ImageAccordionDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/image-accordion/ImageAccordionThumbnail").then(
      (m) => m.ImageAccordionThumbnail,
    ),
  sources: [
    {
      fileName: "ImageAccordion.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/image-accordion/ImageAccordion.tsx?raw"),
    },
    {
      fileName: "ImageAccordionDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/image-accordion/ImageAccordionDemo.tsx?raw"),
    },
  ],
};
