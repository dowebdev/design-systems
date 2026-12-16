import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const maxLengthPattern: Pattern = {
  slug: "max-length",

  name: "Max Length",
  nameKo: "입력 제한",
  aliases: ["글자 수 제한", "최대 길이", "길이 제한", "maxlength"],
  category: "text-input",
  summary: "한도에 닿으면 입력을 멈춤",
  description:
    "정해진 글자 수를 채우면 더 입력되지 않게 하는 패턴입니다. 왜 글자가 안 들어가는지 알 수 있도록 한도를 미리 적고, 다 채웠을 때 바로 알립니다.",
  tags: [...BASE_TAGS, "maxlength", "Form"],
  loadGuide: () => import("@/entities/pattern/catalog/max-length/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/max-length/MaxLengthFieldDemo").then(
      (m) => m.MaxLengthFieldDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/max-length/MaxLengthFieldThumbnail").then(
      (m) => m.MaxLengthFieldThumbnail,
    ),
  sources: [
    {
      fileName: "MaxLengthField.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/max-length/MaxLengthField.tsx?raw"),
    },
    {
      fileName: "MaxLengthFieldDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/max-length/MaxLengthFieldDemo.tsx?raw"),
    },
  ],
};
