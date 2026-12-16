import { type Pattern } from "@/entities/pattern/model/pattern";

export const signifierPattern: Pattern = {
  slug: "signifier",

  kind: "concept",
  name: "Signifier",
  nameKo: "시그니파이어",
  aliases: [
    "인스타그램",
    "Instagram",
    "기표",
    "조작 단서",
    "표시",
    "끌기 손잡이 표시",
    "노먼",
    "visual cue",
  ],
  category: "ux-laws",
  example: {
    service: "인스타그램",
    title: "여러 장 게시물 아래 점 표시",
  },
  summary: "무엇을 어디서 할 수 있는지 알려 주는 표시",
  description:
    "할 수 있는 일과 그 위치를 알려 주는 별도의 표시입니다. 문에 붙은 '미세요' 글자, 목록 옆의 그립(⠿) 기호, 사진 아래 점 표시처럼 형태만으로 드러나지 않는 조작을 사람들이 알아챌 수 있게 합니다.",
  tags: ["UX 법칙", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/signifier/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/signifier/SignifierDemo").then((m) => m.SignifierDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/signifier/SignifierThumbnail").then(
      (m) => m.SignifierThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/signifier/SignifierDemo.tsx?raw"),
};
