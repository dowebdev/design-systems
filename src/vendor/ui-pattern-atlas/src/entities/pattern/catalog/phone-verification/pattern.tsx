import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const phoneVerificationPattern: Pattern = {
  slug: "phone-verification",

  name: "Phone Verification",
  nameKo: "휴대폰 본인인증",
  aliases: [
    "본인인증",
    "휴대폰 인증",
    "통신사 인증",
    "실명 인증",
    "identity verification",
    "mobile verification",
  ],
  category: "finance",
  summary: "통신사와 번호로 받은 인증번호를 제한 시간 안에 확인",
  description:
    "통신사를 고르고 휴대폰 번호로 인증번호를 받아 제한 시간 안에 입력하는 본인 확인 흐름입니다. 번호를 보낸 뒤에야 인증번호 칸이 나타나고, 시간이 지나면 다시 받게 합니다.",
  tags: [...BASE_TAGS, "fieldset", "one-time-code"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/phone-verification/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/phone-verification/PhoneVerificationDemo").then(
      (m) => m.PhoneVerificationDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/phone-verification/PhoneVerificationThumbnail").then(
      (m) => m.PhoneVerificationThumbnail,
    ),
  sources: [
    {
      fileName: "PhoneVerification.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/phone-verification/PhoneVerification.tsx?raw"),
    },
    {
      fileName: "PhoneVerificationDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/phone-verification/PhoneVerificationDemo.tsx?raw"),
    },
  ],
};
