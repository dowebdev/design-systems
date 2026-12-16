import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const closeButtonPattern: Pattern = {
  slug: "close-button",

  name: "Close Button",
  nameKo: "닫기 버튼",
  aliases: ["닫기", "엑스 버튼", "X 버튼", "dismiss button"],
  category: "button",
  summary: "떠 있는 창을 치우는 X 버튼",
  description:
    "창이나 알림의 모서리에 X를 두어 지금 보는 것을 치우는 패턴입니다. 화면을 옮기지 않고 아래에 있던 화면으로 돌아가며, 저장이나 취소와는 뜻이 다릅니다.",
  tags: [...BASE_TAGS, "aria-label", "Icon"],
  loadGuide: () => import("@/entities/pattern/catalog/close-button/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/close-button/CloseButtonDemo").then(
      (m) => m.CloseButtonDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/close-button/CloseButtonThumbnail").then(
      (m) => m.CloseButtonThumbnail,
    ),
  sources: [
    {
      fileName: "CloseButton.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/close-button/CloseButton.tsx?raw"),
    },
    {
      fileName: "CloseButtonDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/close-button/CloseButtonDemo.tsx?raw"),
    },
  ],
};
