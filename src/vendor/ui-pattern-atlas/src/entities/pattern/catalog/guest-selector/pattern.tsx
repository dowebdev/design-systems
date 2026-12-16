import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const guestSelectorPattern: Pattern = {
  slug: "guest-selector",

  name: "Guest Selector",
  nameKo: "인원 선택",
  aliases: [
    "인원 수 선택",
    "성인 어린이 선택",
    "투숙 인원",
    "게스트 선택",
    "guest picker",
    "travelers",
  ],
  category: "booking",
  summary: "성인, 어린이, 유아를 나눠 세고 최대 인원에서 멈춤",
  description:
    "성인, 어린이, 유아처럼 나이별로 인원을 −와 + 버튼으로 세는 선택기입니다. 성인은 한 명 아래로 줄지 않고, 숙소의 최대 인원에 닿으면 더 늘릴 수 없는 이유를 보여 줍니다.",
  tags: [...BASE_TAGS, "aria-expanded", "aria-live"],
  loadGuide: () => import("@/entities/pattern/catalog/guest-selector/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/guest-selector/GuestSelectorDemo").then(
      (m) => m.GuestSelectorDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/guest-selector/GuestSelectorThumbnail").then(
      (m) => m.GuestSelectorThumbnail,
    ),
  sources: [
    {
      fileName: "GuestSelector.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/guest-selector/GuestSelector.tsx?raw"),
    },
    {
      fileName: "GuestSelectorDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/guest-selector/GuestSelectorDemo.tsx?raw"),
    },
  ],
};
