import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const meterPattern: Pattern = {
  slug: "meter",

  name: "Meter",
  nameKo: "사용량 미터",
  aliases: ["미터", "용량 표시", "저장 공간 표시", "사용량 바", "usage bar", "quota bar", "gauge"],
  category: "indicator",
  summary: "저장 공간처럼 정해진 범위 안의 현재 양",
  description:
    "저장 공간이나 월 사용량처럼 한도가 정해진 양이 얼마나 찼는지 막대로 보여 주는 패턴입니다. 한도에 가까워지면 색과 문구로 미리 알립니다.",
  tags: [...BASE_TAGS, "meter", "aria-valuetext"],
  loadGuide: () => import("@/entities/pattern/catalog/meter/guide").then((m) => m.guide),
  loadPreview: () => import("@/entities/pattern/catalog/meter/MeterDemo").then((m) => m.MeterDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/meter/MeterThumbnail").then((m) => m.MeterThumbnail),
  sources: [
    {
      fileName: "Meter.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/meter/Meter.tsx?raw"),
    },
    {
      fileName: "MeterDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/meter/MeterDemo.tsx?raw"),
    },
  ],
};
