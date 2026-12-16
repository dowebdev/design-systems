import { type Pattern } from "@/entities/pattern/model/pattern";

export const sunkCostEffectPattern: Pattern = {
  slug: "sunk-cost-effect",

  kind: "concept",
  name: "Sunk Cost Effect",
  nameKo: "매몰 비용 효과",
  aliases: ["매몰 비용의 오류", "넷플릭스", "Netflix", "이어 보기", "sunk cost fallacy"],
  category: "habit-motivation",
  example: {
    service: "넷플릭스",
    title: "‘별로예요’ 누른 시리즈를 시청 중 목록에서 빼기",
  },
  summary: "이미 들여 되돌릴 수 없는 시간·노력이 아까워 중단이나 전환을 망설인다",
  description:
    "이미 들여 되돌릴 수 없는 돈·시간·노력이 아까워, 앞으로 얻을 것이 적은데도 하던 일을 계속하는 경향입니다. 진행률이나 지난 결제를 보여 줄 때는 그만두는 길을 같은 무게로 두어야 합니다.",
  tags: ["습관과 동기", "UX 심리"],
  loadGuide: () => import("@/entities/pattern/catalog/sunk-cost-effect/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/sunk-cost-effect/SunkCostDemo").then((m) => m.SunkCostDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/sunk-cost-effect/SunkCostThumbnail").then(
      (m) => m.SunkCostThumbnail,
    ),
  loadDemoSource: () => import("@/entities/pattern/catalog/sunk-cost-effect/SunkCostDemo.tsx?raw"),
};
