import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const speedDialPattern: Pattern = {
  slug: "speed-dial",

  name: "Speed Dial",
  nameKo: "스피드 다이얼",
  aliases: ["펼치는 플로팅 버튼", "확장 FAB", "플로팅 메뉴", "expanding FAB", "FAB menu"],
  category: "button",
  summary: "플로팅 버튼을 누르면 펼쳐지는 작은 동작 목록",
  description:
    "화면 위에 떠 있는 버튼을 누르면 관련 동작 몇 개가 위로 펼쳐지는 패턴입니다. 큰 버튼은 닫기 버튼으로 바뀌고, 동작을 고르면 다시 접힙니다.",
  tags: [...BASE_TAGS, "aria-expanded", "Focus management"],
  loadGuide: () => import("@/entities/pattern/catalog/speed-dial/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/speed-dial/SpeedDialDemo").then((m) => m.SpeedDialDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/speed-dial/SpeedDialThumbnail").then(
      (m) => m.SpeedDialThumbnail,
    ),
  sources: [
    {
      fileName: "SpeedDial.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/speed-dial/SpeedDial.tsx?raw"),
    },
    {
      fileName: "SpeedDialDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/speed-dial/SpeedDialDemo.tsx?raw"),
    },
  ],
};
