import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const playbackSpeedPattern: Pattern = {
  slug: "playback-speed",

  name: "Playback Speed",
  nameKo: "재생 속도",
  aliases: ["배속", "재생 속도 선택", "속도 조절", "1.5배속", "speed control", "playback rate"],
  category: "media",
  summary: "0.5배부터 2배까지 재생 속도를 고르는 메뉴",
  description:
    "재생 속도를 0.5배부터 2배까지 고르는 메뉴입니다. 지금 속도에 체크를 두고, 속도를 바꾸면 남은 시간도 함께 바꿔 보여 줍니다.",
  tags: [...BASE_TAGS, "menuitemradio", "aria-haspopup"],
  loadGuide: () => import("@/entities/pattern/catalog/playback-speed/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/playback-speed/PlaybackSpeedDemo").then(
      (m) => m.PlaybackSpeedDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/playback-speed/PlaybackSpeedThumbnail").then(
      (m) => m.PlaybackSpeedThumbnail,
    ),
  sources: [
    {
      fileName: "PlaybackSpeedMenu.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/playback-speed/PlaybackSpeedMenu.tsx?raw"),
    },
    {
      fileName: "PlaybackSpeedDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/playback-speed/PlaybackSpeedDemo.tsx?raw"),
    },
  ],
};
