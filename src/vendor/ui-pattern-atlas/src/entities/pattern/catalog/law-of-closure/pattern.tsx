import { type Pattern } from "@/entities/pattern/model/pattern";

export const lawOfClosurePattern: Pattern = {
  slug: "law-of-closure",

  kind: "concept",
  name: "Law of Closure",
  nameKo: "폐쇄성의 법칙",
  aliases: [
    "애플 뮤직",
    "Apple Music",
    "게슈탈트 폐쇄성",
    "닫힘의 법칙",
    "빈 곳 채워 보기",
    "걸친 카드",
    "gestalt closure",
    "peek",
  ],
  category: "ux-laws",
  example: {
    service: "애플 뮤직",
    title: "화면 끝에 걸친 앨범 카드로 숨은 목록 알아채기",
  },
  summary: "덜 그린 모양도 사람은 완성된 모양으로 본다",
  description:
    "빈 곳이 있는 모양도 사람은 빈 곳을 채워 완성된 하나로 보는 게슈탈트 원리입니다. 가로 목록 끝에 카드를 조금 걸쳐 두면 잘린 카드를 온전한 카드로 읽고 옆에 더 있다는 것을 알아챕니다.",
  tags: ["UX 법칙", "게슈탈트"],
  loadGuide: () => import("@/entities/pattern/catalog/law-of-closure/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/law-of-closure/LawOfClosureDemo").then(
      (m) => m.LawOfClosureDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/law-of-closure/LawOfClosureThumbnail").then(
      (m) => m.LawOfClosureThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/law-of-closure/LawOfClosureDemo.tsx?raw"),
};
