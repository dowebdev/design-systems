import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const recurringEventScopePattern: Pattern = {
  slug: "recurring-event-scope",

  name: "Recurring Event Edit Scope",
  nameKo: "반복 일정 수정 범위 선택",
  aliases: [
    "반복 일정 편집",
    "이후 일정 수정",
    "시리즈 수정",
    "edit recurring event",
    "this and following events",
    "edit series",
  ],
  category: "special-input",
  summary: "반복 회의에서 변경할 회차를 미리 보고 시간 수정",
  description:
    "반복 회의의 시간을 바꿀 때 이번 일정만, 이번 및 이후 일정, 모든 일정 중 하나를 선택합니다. 저장하기 전에 달력에서 영향을 받는 회차와 새 시간을 확인하고 취소하거나 적용합니다.",
  tags: [...BASE_TAGS, "Calendar", "Scheduling"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/recurring-event-scope/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/recurring-event-scope/RecurringEventScopeDemo").then(
      (m) => m.RecurringEventScopeDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/recurring-event-scope/RecurringEventScopeThumbnail").then(
      (m) => m.RecurringEventScopeThumbnail,
    ),
  sources: [
    {
      fileName: "RecurringEventScope.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/recurring-event-scope/RecurringEventScope.tsx?raw"),
    },
    {
      fileName: "RecurringEventScopeDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/recurring-event-scope/RecurringEventScopeDemo.tsx?raw"),
    },
  ],
};
