import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const clearButtonPattern: Pattern = {
  slug: "clear-button",

  name: "Clear Button",
  nameKo: "지우기 버튼",
  aliases: ["입력 지우기", "엑스 버튼", "값 비우기", "clear input"],
  category: "text-input",
  summary: "입력한 값을 한 번에 비우기",
  description:
    "값이 들어 있는 입력칸 끝에 X 버튼을 두어 한 번에 비우는 패턴입니다. 지운 뒤에도 초점이 칸에 남아 바로 다시 쓸 수 있습니다.",
  tags: [...BASE_TAGS, "aria-label", "Form"],
  loadGuide: () => import("@/entities/pattern/catalog/clear-button/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/clear-button/ClearableFieldDemo").then(
      (m) => m.ClearableFieldDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/clear-button/ClearableFieldThumbnail").then(
      (m) => m.ClearableFieldThumbnail,
    ),
  sources: [
    {
      fileName: "ClearableField.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/clear-button/ClearableField.tsx?raw"),
    },
    {
      fileName: "ClearableFieldDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/clear-button/ClearableFieldDemo.tsx?raw"),
    },
  ],
};
