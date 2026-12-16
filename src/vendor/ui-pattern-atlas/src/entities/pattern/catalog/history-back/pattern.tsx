import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const historyBackPattern: Pattern = {
  slug: "history-back",

  name: "History Back",
  nameKo: "히스토리 뒤로 가기",
  aliases: [
    "방문 기록 뒤로 가기",
    "시간순 뒤로 가기",
    "이전 화면으로",
    "temporal back",
    "history navigation",
    "history.back",
    "방금 보던 화면으로 돌아가기",
  ],
  category: "navigation",
  summary: "방문한 순서대로 직전 화면으로 돌아가기",
  description:
    "사용자가 실제로 거쳐 온 방문 기록(스택)을 역순으로 되짚어 직전 화면으로 돌아가는 이동 패턴입니다. 검색이나 추천 링크처럼 어떤 경로로 들어왔든 방금 보던 화면으로 그대로 복귀합니다.",
  tags: [...BASE_TAGS, "History stack", "Temporal navigation"],
  loadGuide: () => import("@/entities/pattern/catalog/history-back/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/history-back/HistoryBackDemo").then(
      (m) => m.HistoryBackDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/history-back/HistoryBackThumbnail").then(
      (m) => m.HistoryBackThumbnail,
    ),
  sources: [
    {
      fileName: "HistoryBack.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/history-back/HistoryBack.tsx?raw"),
    },
    {
      fileName: "HistoryBackDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/history-back/HistoryBackDemo.tsx?raw"),
    },
  ],
};
