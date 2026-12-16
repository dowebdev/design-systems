import { type Pattern } from "@/entities/pattern/model/pattern";

export const trickQuestionPattern: Pattern = {
  slug: "trick-question",

  kind: "concept",
  name: "Trick Question",
  nameKo: "함정 질문",
  aliases: [
    "헷갈리는 문구",
    "이중 부정",
    "꼬인 질문",
    "트릭 퀘스천",
    "double negative",
    "confusing opt-out",
  ],
  category: "dark-patterns",
  summary: "뜻을 헷갈리게 써서 원치 않는 선택을 하게 하기",
  description:
    "부정을 겹치거나 항목마다 체크의 뜻을 바꿔, 대충 읽으면 원치 않는 쪽을 고르게 만드는 다크 패턴입니다. 바른 방법은 켰을 때 일어나는 일을 한 가지 뜻의 긍정문으로 쓰고 기본값은 꺼 두는 것입니다.",
  tags: ["다크 패턴"],
  loadGuide: () => import("@/entities/pattern/catalog/trick-question/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/trick-question/TrickQuestionDemo").then(
      (m) => m.TrickQuestionDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/trick-question/TrickQuestionThumbnail").then(
      (m) => m.TrickQuestionThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/trick-question/TrickQuestionDemo.tsx?raw"),
};
