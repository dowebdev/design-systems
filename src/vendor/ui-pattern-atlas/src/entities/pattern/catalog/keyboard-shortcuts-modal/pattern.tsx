import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const keyboardShortcutsModalPattern: Pattern = {
  slug: "keyboard-shortcuts-modal",

  name: "Keyboard Shortcuts Modal",
  nameKo: "단축키 안내 모달",
  aliases: [
    "단축키 재지정",
    "키 조합 충돌",
    "단축키 치트시트",
    "키보드 단축키 목록",
    "핫키 안내",
    "shortcuts cheat sheet",
    "hotkey modal",
    "물음표 눌러서 단축키 보기",
  ],
  category: "overlay",
  summary: "단축키를 확인하고 충돌을 피해서 빠른 검색 키를 변경",
  description:
    "문서 작업 공간에서 ? 키나 버튼으로 단축키 안내를 엽니다. 빠른 검색의 새 키 조합을 입력하면 충돌하는 기능을 알려 주고, 저장하면 새 조합으로 검색을 열 수 있습니다.",
  tags: [...BASE_TAGS, "kbd", "Shortcuts", "Dialog"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/keyboard-shortcuts-modal/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/keyboard-shortcuts-modal/KeyboardShortcutsModalDemo").then(
      (m) => m.KeyboardShortcutsModalDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/keyboard-shortcuts-modal/KeyboardShortcutsModalThumbnail").then(
      (m) => m.KeyboardShortcutsModalThumbnail,
    ),
  sources: [
    {
      fileName: "KeyboardShortcutsModal.tsx",
      role: "Component",
      load: () =>
        import("@/shared/ui/patterns/keyboard-shortcuts-modal/KeyboardShortcutsModal.tsx?raw"),
    },
    {
      fileName: "KeyboardShortcutsModalDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/keyboard-shortcuts-modal/KeyboardShortcutsModalDemo.tsx?raw"),
    },
  ],
};
