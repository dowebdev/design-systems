import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const popupPattern: Pattern = {
  slug: "popup",

  name: "Non-modal Popup",
  nameKo: "팝업",
  aliases: ["레이어 팝업", "비모달 팝업", "이벤트 팝업", "pop-up"],
  category: "overlay",
  summary: "뒤 화면을 막지 않는 작은 안내 창",
  description:
    "화면 한쪽에 작은 창을 띄우되 뒤 화면을 계속 쓸 수 있게 하는 패턴입니다. 읽지 않아도 하던 일을 이어 갈 수 있고, 닫기와 오늘 그만 보기로 스스로 치울 수 있습니다.",
  tags: [...BASE_TAGS, "dialog", "Non-modal"],
  loadGuide: () => import("@/entities/pattern/catalog/popup/guide").then((m) => m.guide),
  loadPreview: () => import("@/entities/pattern/catalog/popup/PopupDemo").then((m) => m.PopupDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/popup/PopupThumbnail").then((m) => m.PopupThumbnail),
  sources: [
    {
      fileName: "Popup.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/popup/Popup.tsx?raw"),
    },
    {
      fileName: "PopupDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/popup/PopupDemo.tsx?raw"),
    },
  ],
};
