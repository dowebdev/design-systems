import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const autoplayNextPattern: Pattern = {
  slug: "autoplay-next",

  name: "Autoplay Next",
  nameKo: "다음 동영상 자동 재생",
  aliases: ["다음 영상", "자동 재생", "업넥스트", "이어 보기", "up next", "autoplay"],
  category: "media",
  summary: "영상이 끝나면 몇 초 뒤 다음 영상을 재생하고 취소할 수 있게",
  description:
    "영상이 끝나면 다음 영상을 보여 주고 몇 초 카운트다운 뒤 재생하는 패턴입니다. 취소와 지금 재생을 같은 크기로 두고, 자동 재생은 설정에서 끌 수 있습니다.",
  tags: [...BASE_TAGS, "countdown", "section"],
  loadGuide: () => import("@/entities/pattern/catalog/autoplay-next/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/autoplay-next/AutoplayNextDemo").then(
      (m) => m.AutoplayNextDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/autoplay-next/AutoplayNextThumbnail").then(
      (m) => m.AutoplayNextThumbnail,
    ),
  sources: [
    {
      fileName: "UpNext.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/autoplay-next/UpNext.tsx?raw"),
    },
    {
      fileName: "AutoplayNextDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/autoplay-next/AutoplayNextDemo.tsx?raw"),
    },
  ],
};
