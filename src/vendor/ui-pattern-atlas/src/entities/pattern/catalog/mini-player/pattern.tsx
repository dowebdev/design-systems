import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const miniPlayerPattern: Pattern = {
  slug: "mini-player",

  name: "Mini Player",
  nameKo: "미니 플레이어",
  aliases: [
    "작은 플레이어",
    "떠 있는 플레이어",
    "PIP",
    "도킹 플레이어",
    "floating player",
    "sticky player",
  ],
  category: "media",
  summary: "플레이어가 화면 밖으로 나가면 구석에 작게 붙어 재생을 이어 감",
  description:
    "스크롤해서 플레이어가 화면 밖으로 나가면 구석에 작은 플레이어를 띄워 재생을 이어 가는 패턴입니다. 누르면 원래 플레이어로 돌아가고, 닫으면 재생을 멈춥니다.",
  tags: [...BASE_TAGS, "scroll", "section"],
  loadGuide: () => import("@/entities/pattern/catalog/mini-player/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/mini-player/MiniPlayerDemo").then((m) => m.MiniPlayerDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/mini-player/MiniPlayerThumbnail").then(
      (m) => m.MiniPlayerThumbnail,
    ),
  sources: [
    {
      fileName: "MiniPlayer.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/mini-player/MiniPlayer.tsx?raw"),
    },
    {
      fileName: "MiniPlayerDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/mini-player/MiniPlayerDemo.tsx?raw"),
    },
  ],
};
