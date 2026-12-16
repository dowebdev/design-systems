import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const secureKeypadPattern: Pattern = {
  slug: "secure-keypad",

  name: "Secure Keypad",
  nameKo: "보안 키패드",
  aliases: [
    "무작위 키패드",
    "랜덤 키패드",
    "재배열 키패드",
    "가상 키패드",
    "randomized keypad",
    "scrambled keypad",
  ],
  category: "finance",
  summary: "숫자 배열을 섞어 누른 위치로 비밀번호를 알 수 없게",
  description:
    "숫자와 빈 칸을 섞어 배치한 키패드입니다. 누른 위치만으로는 비밀번호를 알 수 없고, 재배열 버튼으로 배열을 다시 섞습니다.",
  tags: [...BASE_TAGS, "aria-live", "Keypad"],
  loadGuide: () => import("@/entities/pattern/catalog/secure-keypad/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/secure-keypad/SecureKeypadDemo").then(
      (m) => m.SecureKeypadDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/secure-keypad/SecureKeypadThumbnail").then(
      (m) => m.SecureKeypadThumbnail,
    ),
  sources: [
    {
      fileName: "SecureKeypad.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/secure-keypad/SecureKeypad.tsx?raw"),
    },
    {
      fileName: "SecureKeypadDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/secure-keypad/SecureKeypadDemo.tsx?raw"),
    },
  ],
};
