import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const magneticButtonPattern: Pattern = {
  slug: "magnetic-button",
  name: "Magnetic Button",
  nameKo: "마그네틱 버튼",
  aliases: ["자석 버튼", "끌리는 버튼", "magnetic cursor", "sticky button"],
  category: "cursor",
  summary: "포인터가 다가오면 끌려오는 버튼",
  description:
    "포인터가 가까이 오면 버튼이 그쪽으로 조금 끌려오고, 멀어지면 제자리로 돌아가는 패턴입니다. 누를 곳을 눈에 띄게 하되 누르는 방법은 보통 버튼과 같습니다.",
  tags: [...BASE_TAGS, "Pointer events", "CSS variables"],
  loadGuide: () => import("@/entities/pattern/catalog/magnetic-button/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/magnetic-button/MagneticButtonDemo").then(
      (m) => m.MagneticButtonDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/magnetic-button/MagneticButtonThumbnail").then(
      (m) => m.MagneticButtonThumbnail,
    ),
  sources: [
    {
      fileName: "MagneticButton.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/magnetic-button/MagneticButton.tsx?raw"),
    },
    {
      fileName: "MagneticButtonDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/magnetic-button/MagneticButtonDemo.tsx?raw"),
    },
  ],
};
