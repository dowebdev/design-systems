import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const emojiPickerPattern: Pattern = {
  slug: "emoji-picker",

  name: "Emoji Picker",
  nameKo: "이모지 선택기",
  aliases: ["이모티콘 선택", "이모지 패널", "이모지 키보드", "emoji keyboard", "emoji panel"],
  category: "text-input",
  summary: "분류와 검색으로 이모지를 고르는 판",
  description:
    "입력 칸 옆 버튼으로 이모지 판을 열고, 분류나 이름 검색으로 찾아 글에 넣는 패턴입니다. 고르면 판이 닫히고 입력 칸으로 돌아갑니다.",
  tags: [...BASE_TAGS, "aria-label", "Search"],
  loadGuide: () => import("@/entities/pattern/catalog/emoji-picker/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/emoji-picker/EmojiPickerDemo").then(
      (m) => m.EmojiPickerDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/emoji-picker/EmojiPickerThumbnail").then(
      (m) => m.EmojiPickerThumbnail,
    ),
  sources: [
    {
      fileName: "EmojiPicker.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/emoji-picker/EmojiPicker.tsx?raw"),
    },
    {
      fileName: "EmojiPickerDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/emoji-picker/EmojiPickerDemo.tsx?raw"),
    },
  ],
};
