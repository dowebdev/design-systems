import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const phoneInputPattern: Pattern = {
  slug: "phone-input",

  name: "Phone Input",
  nameKo: "전화번호 입력",
  aliases: [
    "국가 번호 선택",
    "휴대폰 번호 입력",
    "국제 전화번호",
    "phone number input",
    "tel input",
    "country code",
  ],
  category: "text-input",
  summary: "국가 번호를 고르고 형식에 맞춰 입력",
  description:
    "국가 번호를 먼저 고르고, 그 나라 형식에 맞춰 번호를 묶어 보여 주는 입력 패턴입니다. 저장할 때는 숫자만 모아 +82로 시작하는 국제 형식으로 만듭니다.",
  tags: [...BASE_TAGS, "type=tel", "E.164"],
  loadGuide: () => import("@/entities/pattern/catalog/phone-input/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/phone-input/PhoneInputDemo").then((m) => m.PhoneInputDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/phone-input/PhoneInputThumbnail").then(
      (m) => m.PhoneInputThumbnail,
    ),
  sources: [
    {
      fileName: "PhoneInput.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/phone-input/PhoneInput.tsx?raw"),
    },
    {
      fileName: "PhoneInputDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/phone-input/PhoneInputDemo.tsx?raw"),
    },
  ],
};
