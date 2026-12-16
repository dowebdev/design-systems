import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const helperTextPattern: Pattern = {
  slug: "helper-text",

  name: "Helper Text",
  nameKo: "안내 문구",
  aliases: ["도움말 문구", "입력 안내", "힌트", "hint text"],
  category: "text-input",
  summary: "입력칸 아래에 남아 있는 설명",
  description:
    "입력 규칙이나 이유를 입력칸 아래에 늘 보여 주는 글입니다. 플레이스홀더와 달리 글자를 넣어도 사라지지 않아, 쓰는 동안 규칙을 다시 볼 수 있습니다.",
  tags: [...BASE_TAGS, "aria-describedby", "Form"],
  loadGuide: () => import("@/entities/pattern/catalog/helper-text/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/helper-text/HelperTextFieldDemo").then(
      (m) => m.HelperTextFieldDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/helper-text/HelperTextFieldThumbnail").then(
      (m) => m.HelperTextFieldThumbnail,
    ),
  sources: [
    {
      fileName: "HelperTextField.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/helper-text/HelperTextField.tsx?raw"),
    },
    {
      fileName: "HelperTextFieldDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/helper-text/HelperTextFieldDemo.tsx?raw"),
    },
  ],
};
