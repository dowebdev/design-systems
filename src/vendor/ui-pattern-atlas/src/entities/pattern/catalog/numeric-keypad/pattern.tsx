import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const numericKeypadPattern: Pattern = {
  slug: "numeric-keypad",

  name: "Numeric Keypad",
  nameKo: "숫자 키패드",
  aliases: ["숫자판", "키패드", "금액 입력", "number pad", "PIN pad"],
  category: "text-input",
  summary: "화면 안에 둔 큰 숫자 버튼",
  description:
    "화면에 0부터 9까지의 큰 버튼을 두어 숫자를 누르게 하는 패턴입니다. 기기 키보드가 가리지 않으므로, 입력한 값과 다음 버튼이 늘 같은 자리에 보입니다.",
  tags: [...BASE_TAGS, 'role="group"', "Keyboard"],
  loadGuide: () => import("@/entities/pattern/catalog/numeric-keypad/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/numeric-keypad/NumericKeypadDemo").then(
      (m) => m.NumericKeypadDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/numeric-keypad/NumericKeypadThumbnail").then(
      (m) => m.NumericKeypadThumbnail,
    ),
  sources: [
    {
      fileName: "NumericKeypad.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/numeric-keypad/NumericKeypad.tsx?raw"),
    },
    {
      fileName: "NumericKeypadDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/numeric-keypad/NumericKeypadDemo.tsx?raw"),
    },
  ],
};
