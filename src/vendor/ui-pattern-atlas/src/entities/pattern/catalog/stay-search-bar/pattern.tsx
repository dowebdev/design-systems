import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const staySearchBarPattern: Pattern = {
  slug: "stay-search-bar",

  name: "Stay Search Bar",
  nameKo: "숙소 검색 바",
  aliases: [
    "숙소 검색",
    "여행 검색 바",
    "장소 날짜 인원",
    "호텔 검색",
    "travel search",
    "booking search bar",
  ],
  category: "booking",
  summary: "여행지, 날짜, 인원을 한 줄에서 차례로 받는 검색 바",
  description:
    "여행지, 날짜, 인원을 칸으로 나눈 한 줄짜리 검색 바입니다. 칸을 누르면 아래에 그 칸의 패널이 열리고, 하나를 고르면 다음 빈 칸으로 넘어가 한 번에 채울 수 있습니다.",
  tags: [...BASE_TAGS, "aria-expanded", "aria-pressed"],
  loadGuide: () => import("@/entities/pattern/catalog/stay-search-bar/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/stay-search-bar/StaySearchBarDemo").then(
      (m) => m.StaySearchBarDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/stay-search-bar/StaySearchBarThumbnail").then(
      (m) => m.StaySearchBarThumbnail,
    ),
  sources: [
    {
      fileName: "StaySearchBar.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/stay-search-bar/StaySearchBar.tsx?raw"),
    },
    {
      fileName: "StaySearchBarDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/stay-search-bar/StaySearchBarDemo.tsx?raw"),
    },
  ],
};
