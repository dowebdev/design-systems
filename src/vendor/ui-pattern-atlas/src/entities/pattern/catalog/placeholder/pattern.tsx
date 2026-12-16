import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const placeholderPattern: Pattern = {
  slug: "placeholder",

  name: "Placeholder",
  nameKo: "플레이스홀더",
  aliases: ["입력 예시", "자리 표시 글", "힌트 글자", "placeholder text"],
  category: "text-input",
  summary: "빈 입력칸에 보이는 짧은 예시",
  description:
    "입력칸이 비어 있을 때 어떤 형식으로 쓰는지 예를 흐린 글자로 보여 주는 패턴입니다. 글자를 쓰면 사라지므로, 칸의 이름은 위에 라벨로 따로 남겨 둡니다.",
  tags: [...BASE_TAGS, "placeholder", "Form"],
  loadGuide: () => import("@/entities/pattern/catalog/placeholder/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/placeholder/PlaceholderFieldDemo").then(
      (m) => m.PlaceholderFieldDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/placeholder/PlaceholderFieldThumbnail").then(
      (m) => m.PlaceholderFieldThumbnail,
    ),
  sources: [
    {
      fileName: "PlaceholderField.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/placeholder/PlaceholderField.tsx?raw"),
    },
    {
      fileName: "PlaceholderFieldDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/placeholder/PlaceholderFieldDemo.tsx?raw"),
    },
  ],
};
