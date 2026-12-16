import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const transactionHistoryPattern: Pattern = {
  slug: "transaction-history",

  name: "Transaction History",
  nameKo: "거래 내역",
  aliases: ["입출금 내역", "계좌 내역", "사용 내역", "통장 내역", "statement", "account activity"],
  category: "finance",
  summary: "날짜별로 묶은 입금과 출금 기록",
  description:
    "돈이 들어오고 나간 기록을 날짜별로 묶어 보여 주는 목록입니다. 입금과 출금을 부호와 색으로 나누고, 한쪽만 골라 볼 수 있습니다.",
  tags: [...BASE_TAGS, "aria-pressed", "List"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/transaction-history/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/transaction-history/TransactionHistoryDemo").then(
      (m) => m.TransactionHistoryDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/transaction-history/TransactionHistoryThumbnail").then(
      (m) => m.TransactionHistoryThumbnail,
    ),
  sources: [
    {
      fileName: "TransactionHistory.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/transaction-history/TransactionHistory.tsx?raw"),
    },
    {
      fileName: "TransactionHistoryDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/transaction-history/TransactionHistoryDemo.tsx?raw"),
    },
  ],
};
