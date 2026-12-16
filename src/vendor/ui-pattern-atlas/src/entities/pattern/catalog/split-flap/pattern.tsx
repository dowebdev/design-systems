import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const splitFlapPattern: Pattern = {
  slug: "split-flap",
  name: "Split Flap",
  nameKo: "스플릿 플랩",
  aliases: ["플랩 보드", "공항 안내판", "출발 안내판", "split-flap display", "departure board"],
  category: "text-motion",
  summary: "칸마다 글자가 넘어가며 바뀌는 안내판",
  description:
    "공항이나 역의 출발 안내판처럼 칸마다 글자가 여러 번 넘어가다 멈추는 표현입니다. 왼쪽 칸부터 차례로 멈춰 새 내용이 읽는 순서대로 나타납니다.",
  tags: [...BASE_TAGS, "Keyframes", "Reduced motion"],
  loadGuide: () => import("@/entities/pattern/catalog/split-flap/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/split-flap/SplitFlapDemo").then((m) => m.SplitFlapDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/split-flap/SplitFlapThumbnail").then(
      (m) => m.SplitFlapThumbnail,
    ),
  sources: [
    {
      fileName: "SplitFlap.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/split-flap/SplitFlap.tsx?raw"),
    },
    {
      fileName: "SplitFlapDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/split-flap/SplitFlapDemo.tsx?raw"),
    },
  ],
};
