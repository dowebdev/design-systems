import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const transferListPattern: Pattern = {
  slug: "transfer-list",

  name: "Transfer List",
  nameKo: "트랜스퍼 리스트",
  aliases: ["목록 이동 선택", "듀얼 리스트", "셔틀", "dual listbox", "list shuttle", "transfer"],
  category: "selection",
  summary: "두 목록 사이로 항목을 옮겨 고르는 선택",
  description:
    "전체 목록과 고른 목록을 나란히 두고, 체크한 항목을 가운데 버튼으로 옮기는 선택 패턴입니다. 고른 것이 많아도 목록으로 한눈에 보입니다.",
  tags: [...BASE_TAGS, "fieldset", "Checkbox"],
  loadGuide: () => import("@/entities/pattern/catalog/transfer-list/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/transfer-list/TransferListDemo").then(
      (m) => m.TransferListDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/transfer-list/TransferListThumbnail").then(
      (m) => m.TransferListThumbnail,
    ),
  sources: [
    {
      fileName: "TransferList.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/transfer-list/TransferList.tsx?raw"),
    },
    {
      fileName: "TransferListDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/transfer-list/TransferListDemo.tsx?raw"),
    },
  ],
};
