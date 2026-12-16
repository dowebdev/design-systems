import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const stickyHeaderPattern: Pattern = {
  slug: "sticky-header",

  name: "Sticky Header",
  nameKo: "스티키 헤더",
  aliases: [
    "도달 시 고정",
    "스크롤 고정 헤더",
    "섹션 고정 바",
    "sticky top bar",
    "position sticky",
  ],
  category: "layout",
  summary: "원래 자리에 있다가 상단에 닿는 순간부터 붙는 헤더",
  description:
    "상단 배너나 요약 영역 아래 원래 자리에 놓여 있다가, 스크롤해서 화면 상단에 닿으면 그때부터 고정되는 헤더입니다. 해당 구간이 끝나면 함께 밀려 올라갑니다.",
  tags: [...BASE_TAGS, "position: sticky", "Header", "Scroll"],
  loadGuide: () => import("@/entities/pattern/catalog/sticky-header/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/sticky-header/StickyHeaderDemo").then(
      (m) => m.StickyHeaderDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/sticky-header/StickyHeaderThumbnail").then(
      (m) => m.StickyHeaderThumbnail,
    ),
  sources: [
    {
      fileName: "StickyHeader.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/sticky-header/StickyHeader.tsx?raw"),
    },
    {
      fileName: "StickyHeaderDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/sticky-header/StickyHeaderDemo.tsx?raw"),
    },
  ],
};
