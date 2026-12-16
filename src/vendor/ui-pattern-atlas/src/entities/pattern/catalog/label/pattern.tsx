import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const labelPattern: Pattern = {
  slug: "label",

  name: "Label",
  nameKo: "라벨",
  aliases: ["입력칸 이름", "레이블", "필드 라벨", "form label"],
  category: "text-input",
  summary: "입력칸이 무엇인지 알리는 이름",
  description:
    "입력칸 위나 체크박스 옆에 항상 보이는 이름을 붙이는 패턴입니다. 이름을 눌러도 입력칸이 선택되고, 값을 쓴 뒤에도 무엇을 쓰는 칸인지 남습니다.",
  tags: [...BASE_TAGS, "label", "Form"],
  loadGuide: () => import("@/entities/pattern/catalog/label/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/label/LabeledFieldDemo").then((m) => m.LabeledFieldDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/label/LabeledFieldThumbnail").then(
      (m) => m.LabeledFieldThumbnail,
    ),
  sources: [
    {
      fileName: "LabeledField.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/label/LabeledField.tsx?raw"),
    },
    {
      fileName: "LabeledFieldDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/label/LabeledFieldDemo.tsx?raw"),
    },
  ],
};
