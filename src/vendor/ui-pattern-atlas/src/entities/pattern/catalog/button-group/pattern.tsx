import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const buttonGroupPattern: Pattern = {
  slug: "button-group",

  name: "Button Group",
  nameKo: "버튼 그룹",
  aliases: ["버튼 묶음", "버튼 세트", "붙은 버튼", "button set", "button bar", "joined buttons"],
  category: "button",
  summary: "관련 버튼을 한 덩어리로 붙여 배치",
  description:
    "이전, 오늘, 다음처럼 함께 쓰는 버튼을 테두리 하나로 붙여 한 묶음으로 보여 주는 패턴입니다. 버튼마다 동작은 따로이고, 눌린 상태는 남기지 않습니다.",
  tags: [...BASE_TAGS, "role=group", "aria-live"],
  loadGuide: () => import("@/entities/pattern/catalog/button-group/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/button-group/ButtonGroupDemo").then(
      (m) => m.ButtonGroupDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/button-group/ButtonGroupThumbnail").then(
      (m) => m.ButtonGroupThumbnail,
    ),
  sources: [
    {
      fileName: "ButtonGroup.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/button-group/ButtonGroup.tsx?raw"),
    },
    {
      fileName: "ButtonGroupDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/button-group/ButtonGroupDemo.tsx?raw"),
    },
  ],
};
