import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const kbdPattern: Pattern = {
  slug: "kbd",

  name: "Kbd",
  nameKo: "단축키 표시",
  aliases: ["키보드 단축키", "키캡", "단축키", "keyboard shortcut", "keycap", "hotkey"],
  category: "indicator",
  summary: "눌러야 할 키를 키 모양으로 표시",
  description:
    "⌘ B처럼 눌러야 할 키를 키보드 자판 모양으로 그려 보여 주는 패턴입니다. 버튼 옆에 두어 같은 동작을 키보드로도 할 수 있다는 것을 알립니다.",
  tags: [...BASE_TAGS, "kbd", "aria-keyshortcuts"],
  loadGuide: () => import("@/entities/pattern/catalog/kbd/guide").then((m) => m.guide),
  loadPreview: () => import("@/entities/pattern/catalog/kbd/KbdDemo").then((m) => m.KbdDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/kbd/KbdThumbnail").then((m) => m.KbdThumbnail),
  sources: [
    {
      fileName: "Kbd.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/kbd/Kbd.tsx?raw"),
    },
    {
      fileName: "KbdDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/kbd/KbdDemo.tsx?raw"),
    },
  ],
};
