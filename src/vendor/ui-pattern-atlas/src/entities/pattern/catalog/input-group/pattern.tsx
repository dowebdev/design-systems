import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const inputGroupPattern: Pattern = {
  slug: "input-group",

  name: "Input Group",
  nameKo: "단위 붙은 입력",
  aliases: [
    "인풋 그룹",
    "단위 입력",
    "입력 애드온",
    "input addon",
    "input adornment",
    "affix input",
  ],
  category: "text-input",
  summary: "원, kg 같은 단위나 앞뒤 버튼이 붙은 입력",
  description:
    "입력 칸 앞이나 뒤에 단위, 고정 문구, 버튼을 붙여 한 덩어리로 보여 주는 패턴입니다. 사람은 숫자만 입력하고, 붙은 부분은 입력값에 들어가지 않습니다.",
  tags: [...BASE_TAGS, "inputMode", "aria-describedby"],
  loadGuide: () => import("@/entities/pattern/catalog/input-group/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/input-group/InputGroupDemo").then((m) => m.InputGroupDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/input-group/InputGroupThumbnail").then(
      (m) => m.InputGroupThumbnail,
    ),
  sources: [
    {
      fileName: "InputGroup.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/input-group/InputGroup.tsx?raw"),
    },
    {
      fileName: "InputGroupDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/input-group/InputGroupDemo.tsx?raw"),
    },
  ],
};
