import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const pinPadPattern: Pattern = {
  slug: "pin-pad",

  name: "PIN Pad",
  nameKo: "간편 비밀번호",
  aliases: ["PIN 패드", "간편 인증", "비밀번호 키패드", "6자리 비밀번호", "PIN entry", "passcode"],
  category: "finance",
  summary: "숫자 몇 자리로 빠르게 본인을 확인",
  description:
    "화면 키패드로 숫자 6자리를 누르면 점이 하나씩 채워지는 확인 패턴입니다. 송금이나 결제처럼 자주 하는 확인을 긴 비밀번호 대신 짧게 받습니다.",
  tags: [...BASE_TAGS, "aria-live", "Keypad"],
  loadGuide: () => import("@/entities/pattern/catalog/pin-pad/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/pin-pad/PinPadDemo").then((m) => m.PinPadDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/pin-pad/PinPadThumbnail").then((m) => m.PinPadThumbnail),
  sources: [
    {
      fileName: "PinPad.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/pin-pad/PinPad.tsx?raw"),
    },
    {
      fileName: "PinPadDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/pin-pad/PinPadDemo.tsx?raw"),
    },
  ],
};
