import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const recipientAccountPattern: Pattern = {
  slug: "recipient-account",

  name: "Recipient Account",
  nameKo: "받는 계좌 선택",
  aliases: [
    "계좌 입력",
    "받는 분 확인",
    "예금주 확인",
    "최근 보낸 계좌",
    "payee",
    "account lookup",
  ],
  category: "finance",
  summary: "계좌번호와 은행을 받고 받는 분 이름으로 확인",
  description:
    "송금할 계좌번호와 은행을 받거나 최근 보낸 계좌를 고르는 화면입니다. 다음으로 넘어가기 전에 받는 분 이름을 보여 줘서 잘못 적은 번호를 알아채게 합니다.",
  tags: [...BASE_TAGS, "fieldset", "role=status"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/recipient-account/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/recipient-account/RecipientAccountDemo").then(
      (m) => m.RecipientAccountDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/recipient-account/RecipientAccountThumbnail").then(
      (m) => m.RecipientAccountThumbnail,
    ),
  sources: [
    {
      fileName: "RecipientAccount.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/recipient-account/RecipientAccount.tsx?raw"),
    },
    {
      fileName: "RecipientAccountDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/recipient-account/RecipientAccountDemo.tsx?raw"),
    },
  ],
};
