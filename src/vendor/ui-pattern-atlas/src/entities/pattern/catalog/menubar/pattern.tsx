import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const menubarPattern: Pattern = {
  slug: "menubar",

  name: "Menubar",
  nameKo: "메뉴 바",
  aliases: ["메뉴바", "상단 메뉴 바", "파일 편집 보기 메뉴", "menu bar", "application menu"],
  category: "navigation",
  summary: "데스크톱 앱 상단의 파일·편집·보기 메뉴",
  description:
    "파일, 편집, 보기처럼 명령을 분류한 메뉴를 앱 위쪽에 한 줄로 늘어놓는 패턴입니다. 메뉴 하나를 열면 다른 메뉴에 올리기만 해도 그 메뉴로 바뀝니다.",
  tags: [...BASE_TAGS, "role=menubar", "Keyboard"],
  loadGuide: () => import("@/entities/pattern/catalog/menubar/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/menubar/MenubarDemo").then((m) => m.MenubarDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/menubar/MenubarThumbnail").then((m) => m.MenubarThumbnail),
  sources: [
    {
      fileName: "Menubar.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/menubar/Menubar.tsx?raw"),
    },
    {
      fileName: "MenubarDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/menubar/MenubarDemo.tsx?raw"),
    },
  ],
};
