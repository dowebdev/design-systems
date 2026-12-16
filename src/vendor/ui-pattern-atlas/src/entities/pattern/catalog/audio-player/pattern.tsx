import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const audioPlayerPattern: Pattern = {
  slug: "audio-player",

  name: "Audio Player",
  nameKo: "오디오 플레이어",
  aliases: [
    "팟캐스트 플레이어",
    "음성 플레이어",
    "오디오 재생",
    "15초 뒤로",
    "podcast player",
    "audio controls",
  ],
  category: "media",
  summary: "팟캐스트처럼 말로 된 소리를 이어 듣고 건너뛰는 플레이어",
  description:
    "팟캐스트나 강의처럼 긴 소리를 재생하는 플레이어입니다. 멈춘 곳부터 이어 듣고, 15초 뒤로와 30초 앞으로 버튼으로 다시 듣거나 건너뜁니다.",
  tags: [...BASE_TAGS, "input range", "section"],
  loadGuide: () => import("@/entities/pattern/catalog/audio-player/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/audio-player/AudioPlayerDemo").then(
      (m) => m.AudioPlayerDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/audio-player/AudioPlayerThumbnail").then(
      (m) => m.AudioPlayerThumbnail,
    ),
  sources: [
    {
      fileName: "AudioPlayer.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/audio-player/AudioPlayer.tsx?raw"),
    },
    {
      fileName: "AudioPlayerDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/audio-player/AudioPlayerDemo.tsx?raw"),
    },
  ],
};
