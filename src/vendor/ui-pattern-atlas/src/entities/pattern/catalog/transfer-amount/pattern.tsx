import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const transferAmountPattern: Pattern = {
  slug: "transfer-amount",

  name: "Transfer Amount",
  nameKo: "송금 금액 입력",
  aliases: ["금액 입력", "송금 금액", "금액 빠른 추가", "한글 금액", "amount input", "money input"],
  category: "finance",
  summary: "큰 금액을 말로 읽어 주고 버튼으로 빠르게 더하는 입력",
  description:
    '보낼 금액을 크게 보여 주고 아래에 "15만 원"처럼 말로 읽어 주는 입력입니다. +1만, +5만 같은 버튼으로 금액을 더하고, 잔액을 넘으면 바로 알립니다.',
  tags: [...BASE_TAGS, "aria-describedby", "inputmode"],
  loadGuide: () => import("@/entities/pattern/catalog/transfer-amount/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/transfer-amount/TransferAmountDemo").then(
      (m) => m.TransferAmountDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/transfer-amount/TransferAmountThumbnail").then(
      (m) => m.TransferAmountThumbnail,
    ),
  sources: [
    {
      fileName: "AmountInput.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/transfer-amount/AmountInput.tsx?raw"),
    },
    {
      fileName: "TransferAmountDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/transfer-amount/TransferAmountDemo.tsx?raw"),
    },
  ],
};
