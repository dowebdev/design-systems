import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const hierarchyBackPattern: Pattern = {
  slug: "hierarchy-back",

  name: "Hierarchy Back",
  nameKo: "계층 뒤로 가기",
  aliases: [
    "상위 계층 이동",
    "상위 화면으로",
    "업 내비게이션",
    "hierarchical back",
    "up navigation",
    "parent navigation",
    "딥링크로 들어와도 상위 카테고리로 이동",
  ],
  category: "navigation",
  summary: "진입 경로와 무관하게 현재 화면의 상위 계층으로 이동",
  description:
    "사용자가 어떤 경로로 들어왔는지와 상관없이 정보 구조(IA)상 한 단계 위 부모 화면으로 올라가는 이동 패턴입니다. 알림이나 공유 링크로 깊은 화면에 바로 진입했을 때도 상위 카테고리나 목록으로 안정적으로 이동할 수 있습니다.",
  tags: [...BASE_TAGS, "Up navigation", "Information architecture"],
  loadGuide: () => import("@/entities/pattern/catalog/hierarchy-back/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/hierarchy-back/HierarchyBackDemo").then(
      (m) => m.HierarchyBackDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/hierarchy-back/HierarchyBackThumbnail").then(
      (m) => m.HierarchyBackThumbnail,
    ),
  sources: [
    {
      fileName: "HierarchyBack.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/hierarchy-back/HierarchyBack.tsx?raw"),
    },
    {
      fileName: "HierarchyBackDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/hierarchy-back/HierarchyBackDemo.tsx?raw"),
    },
  ],
};
