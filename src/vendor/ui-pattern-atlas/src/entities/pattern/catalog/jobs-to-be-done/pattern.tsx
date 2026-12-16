import { type Pattern } from "@/entities/pattern/model/pattern";

export const jobsToBeDonePattern: Pattern = {
  slug: "jobs-to-be-done",

  kind: "concept",
  name: "Jobs to Be Done",
  nameKo: "JTBD",
  aliases: [
    "해결할 일",
    "잡스 투 비 던",
    "고객이 고용하는 일",
    "잡 스토리",
    "job story",
    "jobs theory",
  ],
  category: "ux-research",
  summary: "사람들이 제품을 '고용'해 해결하려는 일로 필요를 정리하는 방법",
  description:
    "사람들은 제품 자체가 아니라 어떤 일을 해결하려고 제품을 '고용'한다고 보는 관점입니다. 기능 요청을 그대로 적는 대신 상황, 동기, 바라는 결과로 적으면 더 나은 해결책을 찾을 수 있습니다.",
  tags: ["UX 리서치", "정성 조사"],
  loadGuide: () => import("@/entities/pattern/catalog/jobs-to-be-done/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/jobs-to-be-done/JobsToBeDoneDemo").then(
      (m) => m.JobsToBeDoneDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/jobs-to-be-done/JobsToBeDoneThumbnail").then(
      (m) => m.JobsToBeDoneThumbnail,
    ),
  loadDemoSource: () =>
    import("@/entities/pattern/catalog/jobs-to-be-done/JobsToBeDoneDemo.tsx?raw"),
};
