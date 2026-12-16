import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const relativeTimePattern: Pattern = {
  slug: "relative-time",

  name: "Relative Time",
  nameKo: "상대 시간",
  aliases: ["몇 분 전", "방금 전", "경과 시간", "time ago", "timeago", "relative timestamp"],
  category: "indicator",
  summary: '"3분 전"처럼 지금 기준으로 적은 시각',
  description:
    '기록된 시각을 "방금 전", "5분 전", "어제"처럼 지금을 기준으로 적는 패턴입니다. 얼마나 최근인지 바로 읽히고, 정확한 시각은 누르거나 올려서 확인합니다.',
  tags: [...BASE_TAGS, "time", "Intl.RelativeTimeFormat"],
  loadGuide: () => import("@/entities/pattern/catalog/relative-time/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/relative-time/RelativeTimeDemo").then(
      (m) => m.RelativeTimeDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/relative-time/RelativeTimeThumbnail").then(
      (m) => m.RelativeTimeThumbnail,
    ),
  sources: [
    {
      fileName: "RelativeTime.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/relative-time/RelativeTime.tsx?raw"),
    },
    {
      fileName: "RelativeTimeDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/relative-time/RelativeTimeDemo.tsx?raw"),
    },
  ],
};
