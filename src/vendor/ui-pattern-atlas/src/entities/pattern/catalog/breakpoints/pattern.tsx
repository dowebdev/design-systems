import { type Pattern } from "@/entities/pattern/model/pattern";

export const breakpointsPattern: Pattern = {
  slug: "breakpoints",

  kind: "concept",
  name: "Breakpoints",
  nameKo: "브레이크포인트",
  aliases: [
    "반응형 기준점",
    "분기점",
    "미디어 쿼리",
    "반응형 너비",
    "media query",
    "responsive breakpoints",
  ],
  category: "foundations",
  summary: "레이아웃을 바꾸는 화면 너비 기준",
  description:
    "화면 너비에 따라 열 수나 메뉴 모양을 바꾸는 기준점입니다. 기기 너비마다 하나씩 늘리기보다, 내용이 답답해지거나 줄이 너무 길어지는 너비에서만 바꾸면 기준이 적고 오래 갑니다.",
  tags: ["디자인 기초", "Layout"],
  loadGuide: () => import("@/entities/pattern/catalog/breakpoints/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/breakpoints/BreakpointsDemo").then((m) => m.BreakpointsDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/breakpoints/BreakpointsThumbnail").then(
      (m) => m.BreakpointsThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/breakpoints/BreakpointsDemo.tsx?raw"),
};
