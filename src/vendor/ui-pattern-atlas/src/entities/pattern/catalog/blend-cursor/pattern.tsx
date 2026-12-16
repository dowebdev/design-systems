import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const blendCursorPattern: Pattern = {
  slug: "blend-cursor",
  name: "Blend Mode Cursor",
  nameKo: "블렌드 커서",
  aliases: ["색 반전 커서", "반전 원", "difference cursor", "inverted cursor"],
  category: "cursor",
  summary: "포인터를 따라다니며 색을 뒤집는 원",
  description:
    "포인터를 따라다니는 원이 아래 내용의 색을 뒤집어 보여 주는 표현입니다. mix-blend-mode의 difference를 써서 검은 글자는 희게, 흰 배경은 검게 바뀝니다.",
  tags: [...BASE_TAGS, "mix-blend-mode", "Pointer events"],
  loadGuide: () => import("@/entities/pattern/catalog/blend-cursor/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/blend-cursor/BlendCursorDemo").then(
      (m) => m.BlendCursorDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/blend-cursor/BlendCursorThumbnail").then(
      (m) => m.BlendCursorThumbnail,
    ),
  sources: [
    {
      fileName: "BlendCursor.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/blend-cursor/BlendCursor.tsx?raw"),
    },
    {
      fileName: "BlendCursorDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/blend-cursor/BlendCursorDemo.tsx?raw"),
    },
  ],
};
