import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const referralRewardPattern: Pattern = {
  slug: "referral-reward",

  name: "Referral Reward",
  nameKo: "친구 초대 보상",
  aliases: [
    "초대 코드",
    "추천인 코드",
    "친구 추천",
    "초대 이벤트",
    "referral program",
    "invite code",
  ],
  category: "rewards",
  summary: "내 초대 코드와 보상까지 남은 친구 수",
  description:
    "내 초대 코드와 복사 버튼, 링크 공유 버튼, 보상까지 남은 친구 수를 한 카드에 담은 패턴입니다. 무엇을 하면 무엇을 받는지 한눈에 보여 줍니다.",
  tags: [...BASE_TAGS, "Clipboard API", "Web Share API"],
  loadGuide: () => import("@/entities/pattern/catalog/referral-reward/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/referral-reward/ReferralRewardDemo").then(
      (m) => m.ReferralRewardDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/referral-reward/ReferralRewardThumbnail").then(
      (m) => m.ReferralRewardThumbnail,
    ),
  sources: [
    {
      fileName: "ReferralCard.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/referral-reward/ReferralCard.tsx?raw"),
    },
    {
      fileName: "ReferralRewardDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/referral-reward/ReferralRewardDemo.tsx?raw"),
    },
  ],
};
