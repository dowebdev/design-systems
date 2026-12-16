import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const characterCounterPattern: Pattern = {
  slug: "character-counter",

  name: "Character Counter",
  nameKo: "글자 수 표시",
  aliases: ["글자 수", "글자 수 세기", "남은 글자 수", "character count"],
  category: "text-input",
  summary: "지금 쓴 길이와 한도를 함께 표시",
  description:
    "입력칸 아래에 지금 쓴 글자 수와 한도를 보여 주는 패턴입니다. 한도를 넘겨도 입력을 막지 않고 몇 자를 줄여야 하는지 알려, 다 쓴 뒤에 다듬을 수 있습니다.",
  tags: [...BASE_TAGS, "aria-describedby", "Form"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/character-counter/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/character-counter/CharacterCounterDemo").then(
      (m) => m.CharacterCounterDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/character-counter/CharacterCounterThumbnail").then(
      (m) => m.CharacterCounterThumbnail,
    ),
  sources: [
    {
      fileName: "CharacterCounter.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/character-counter/CharacterCounter.tsx?raw"),
    },
    {
      fileName: "CharacterCounterDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/character-counter/CharacterCounterDemo.tsx?raw"),
    },
  ],
};
