import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const cursorTrailPattern: Pattern = {
  slug: "cursor-trail",
  name: "Cursor Trail",
  nameKo: "커서 트레일",
  aliases: ["커서 꼬리", "마우스 잔상", "mouse trail", "pointer trail"],
  category: "cursor",
  summary: "포인터를 따라오는 점 꼬리",
  description:
    "포인터 뒤로 점이 꼬리처럼 따라오는 표현입니다. 앞의 점을 조금씩 뒤쫓게 해 부드럽게 휘고, 멈추면 한곳에 모입니다.",
  tags: [...BASE_TAGS, "requestAnimationFrame", "Pointer events"],
  loadGuide: () => import("@/entities/pattern/catalog/cursor-trail/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/cursor-trail/CursorTrailDemo").then(
      (m) => m.CursorTrailDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/cursor-trail/CursorTrailThumbnail").then(
      (m) => m.CursorTrailThumbnail,
    ),
  sources: [
    {
      fileName: "CursorTrail.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/cursor-trail/CursorTrail.tsx?raw"),
    },
    {
      fileName: "CursorTrailDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/cursor-trail/CursorTrailDemo.tsx?raw"),
    },
  ],
};
