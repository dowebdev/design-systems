import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const cursorLabelPattern: Pattern = {
  slug: "cursor-label",
  name: "Cursor Label",
  nameKo: "커서 라벨",
  aliases: ["커서 문구", "따라다니는 라벨", "cursor text", "cursor tooltip"],
  category: "cursor",
  summary: "포인터 옆에 누르면 할 일을 표시",
  description:
    "포인터 옆에 '재생'처럼 짧은 말을 붙여 누르면 무슨 일이 일어나는지 알려 주는 패턴입니다. 사진이나 영상 위에 버튼을 따로 그리지 않아도 됩니다.",
  tags: [...BASE_TAGS, "Pointer events", "aria-hidden"],
  loadGuide: () => import("@/entities/pattern/catalog/cursor-label/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/cursor-label/CursorLabelDemo").then(
      (m) => m.CursorLabelDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/cursor-label/CursorLabelThumbnail").then(
      (m) => m.CursorLabelThumbnail,
    ),
  sources: [
    {
      fileName: "CursorLabel.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/cursor-label/CursorLabel.tsx?raw"),
    },
    {
      fileName: "CursorLabelDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/cursor-label/CursorLabelDemo.tsx?raw"),
    },
  ],
};
