import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const cascaderPattern: Pattern = {
  slug: "cascader",

  name: "Cascader",
  nameKo: "단계별 지역 선택",
  aliases: [
    "캐스케이더",
    "연쇄 선택",
    "다단계 선택",
    "지역 선택",
    "cascading select",
    "nested select",
  ],
  category: "selection",
  summary: "시·도 → 구·군처럼 상위를 골라야 하위가 열림",
  description:
    "위 단계를 고르면 그 아래 선택지가 다음 열에 열리는 선택 패턴입니다. 마지막 단계를 고르면 창이 닫히고 고른 경로가 한 줄로 표시됩니다.",
  tags: [...BASE_TAGS, "aria-expanded", "Keyboard"],
  loadGuide: () => import("@/entities/pattern/catalog/cascader/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/cascader/CascaderDemo").then((m) => m.CascaderDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/cascader/CascaderThumbnail").then(
      (m) => m.CascaderThumbnail,
    ),
  sources: [
    {
      fileName: "Cascader.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/cascader/Cascader.tsx?raw"),
    },
    {
      fileName: "CascaderDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/cascader/CascaderDemo.tsx?raw"),
    },
  ],
};
