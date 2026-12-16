import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const blurPattern: Pattern = {
  slug: "blur",

  name: "Blur",
  nameKo: "블러",
  aliases: ["배경 흐림", "흐림 효과", "backdrop blur", "backdrop-filter"],
  category: "overlay",
  summary: "창 뒤를 흐리게 처리",
  description:
    "창을 띄울 때 뒤 화면을 흐리게 하는 패턴입니다. 어둡게 덮지 않아 색과 배치가 남으므로 어디에 있었는지 알 수 있고, 글은 읽히지 않아 창에 집중하게 됩니다.",
  tags: [...BASE_TAGS, "dialog", "backdrop-filter"],
  loadGuide: () => import("@/entities/pattern/catalog/blur/guide").then((m) => m.guide),
  loadPreview: () => import("@/entities/pattern/catalog/blur/BlurDemo").then((m) => m.BlurDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/blur/BlurThumbnail").then((m) => m.BlurThumbnail),
  sources: [
    {
      fileName: "Blur.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/blur/Blur.tsx?raw"),
    },
    {
      fileName: "BlurDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/blur/BlurDemo.tsx?raw"),
    },
  ],
};
