import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const zoomControlsPattern: Pattern = {
  slug: "zoom-controls",

  name: "Zoom Controls",
  nameKo: "확대·축소 버튼",
  aliases: ["확대", "축소", "확대 버튼", "배율 조절", "zoom in", "zoom out"],
  category: "button",
  summary: "지금 보는 것을 단계별로 크게 보기",
  description:
    "지도나 사진 곁에 확대와 축소 버튼, 지금 배율을 두는 패턴입니다. 손가락으로 벌리기 어려운 사람도 한 단계씩 크게 볼 수 있고, 끝에 닿으면 버튼이 멈춥니다.",
  tags: [...BASE_TAGS, "aria-disabled", "Viewer"],
  loadGuide: () => import("@/entities/pattern/catalog/zoom-controls/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/zoom-controls/ZoomControlsDemo").then(
      (m) => m.ZoomControlsDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/zoom-controls/ZoomControlsThumbnail").then(
      (m) => m.ZoomControlsThumbnail,
    ),
  sources: [
    {
      fileName: "ZoomControls.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/zoom-controls/ZoomControls.tsx?raw"),
    },
    {
      fileName: "ZoomControlsDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/zoom-controls/ZoomControlsDemo.tsx?raw"),
    },
  ],
};
