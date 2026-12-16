import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const requiredMarkPattern: Pattern = {
  slug: "required-mark",

  name: "Required and Optional Marks",
  nameKo: "필수·선택 표시",
  aliases: ["필수 입력 표시", "선택 입력", "required field", "optional field"],
  category: "text-input",
  summary: "꼭 채울 칸과 비워도 될 칸을 구분",
  description:
    '입력칸 이름 옆에 "(필수)"나 "(선택)"을 붙여 꼭 채울 칸과 비워도 될 칸을 미리 알리는 패턴입니다. 비운 필수 칸이 있으면 그 칸으로 옮겨 고칠 점을 알립니다.',
  tags: [...BASE_TAGS, "required", "Form"],
  loadGuide: () => import("@/entities/pattern/catalog/required-mark/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/required-mark/MarkedFieldDemo").then(
      (m) => m.MarkedFieldDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/required-mark/MarkedFieldThumbnail").then(
      (m) => m.MarkedFieldThumbnail,
    ),
  sources: [
    {
      fileName: "MarkedField.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/required-mark/MarkedField.tsx?raw"),
    },
    {
      fileName: "MarkedFieldDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/required-mark/MarkedFieldDemo.tsx?raw"),
    },
  ],
};
