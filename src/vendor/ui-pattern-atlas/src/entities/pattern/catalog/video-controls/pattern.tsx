import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const videoControlsPattern: Pattern = {
  slug: "video-controls",

  name: "Video Controls",
  nameKo: "동영상 컨트롤",
  aliases: [
    "비디오 컨트롤",
    "플레이어 컨트롤",
    "재생 바",
    "동영상 플레이어",
    "video player",
    "player controls",
  ],
  category: "media",
  summary: "재생, 위치, 소리, 전체 화면을 다루는 동영상 아래 막대",
  description:
    "동영상 위에 겹쳐 놓는 컨트롤 막대입니다. 재생과 일시정지, 재생 위치와 시간, 음소거, 전체 화면을 한 줄에 두고 단축키로도 다룹니다.",
  tags: [...BASE_TAGS, "input range", "aria-valuetext"],
  loadGuide: () => import("@/entities/pattern/catalog/video-controls/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/video-controls/VideoControlsDemo").then(
      (m) => m.VideoControlsDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/video-controls/VideoControlsThumbnail").then(
      (m) => m.VideoControlsThumbnail,
    ),
  sources: [
    {
      fileName: "VideoControls.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/video-controls/VideoControls.tsx?raw"),
    },
    {
      fileName: "VideoControlsDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/video-controls/VideoControlsDemo.tsx?raw"),
    },
  ],
};
