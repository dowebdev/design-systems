import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const dimPattern: Pattern = {
  slug: "dim",

  name: "Dim",
  nameKo: "딤",
  aliases: ["배경 어둡게", "딤 처리", "스크림", "scrim"],
  category: "overlay",
  summary: "창 뒤를 어둡게 덮는 막",
  description:
    "창을 띄울 때 뒤 화면을 반투명한 검은 막으로 덮는 패턴입니다. 지금은 창에만 응답할 수 있다는 것을 밝기 차이로 알리고, 막을 누르면 창을 닫습니다.",
  tags: [...BASE_TAGS, "dialog", "::backdrop"],
  loadGuide: () => import("@/entities/pattern/catalog/dim/guide").then((m) => m.guide),
  loadPreview: () => import("@/entities/pattern/catalog/dim/DimDemo").then((m) => m.DimDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/dim/DimThumbnail").then((m) => m.DimThumbnail),
  sources: [
    {
      fileName: "Dim.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/dim/Dim.tsx?raw"),
    },
    {
      fileName: "DimDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/dim/DimDemo.tsx?raw"),
    },
  ],
};
