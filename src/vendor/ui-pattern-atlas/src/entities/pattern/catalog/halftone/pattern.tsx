import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const halftonePattern: Pattern = {
  slug: "halftone",
  name: "Halftone",
  nameKo: "하프톤",
  aliases: ["망점", "인쇄 점무늬", "점묘 사진", "dot pattern", "halftone effect"],
  category: "card-gallery",
  summary: "사진을 크기가 다른 점으로 표현",
  description:
    "사진의 밝고 어두움을 점의 크기로 바꿔 인쇄물처럼 보이게 하는 표현입니다. 어두운 곳은 점이 크고 밝은 곳은 작습니다. CSS만 쓰므로 원본 사진과 대체 텍스트를 그대로 둡니다.",
  tags: [...BASE_TAGS, "mix-blend-mode", "CSS filter"],
  loadGuide: () => import("@/entities/pattern/catalog/halftone/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/halftone/HalftoneDemo").then((m) => m.HalftoneDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/halftone/HalftoneThumbnail").then(
      (m) => m.HalftoneThumbnail,
    ),
  sources: [
    {
      fileName: "Halftone.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/halftone/Halftone.tsx?raw"),
    },
    {
      fileName: "HalftoneDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/halftone/HalftoneDemo.tsx?raw"),
    },
  ],
};
