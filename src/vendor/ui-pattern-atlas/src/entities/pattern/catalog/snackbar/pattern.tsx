import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const snackbarPattern: Pattern = {
  slug: "snackbar",

  name: "Snackbar",
  nameKo: "스낵바",
  aliases: ["스넥바", "동작이 있는 알림", "하단 알림 바", "snack bar"],
  category: "feedback",
  summary: "결과와 이어서 할 동작 하나를 함께 알림",
  description:
    "처리 결과를 화면 아래에 잠시 보여 주면서 바로 이어서 할 동작 하나를 함께 두는 패턴입니다. 담은 상품을 보러 가거나 방금 한 일을 되돌리는 것처럼, 하지 않아도 되는 동작에 씁니다.",
  tags: [...BASE_TAGS, "aria-live", "WCAG 2.2.1"],
  loadGuide: () => import("@/entities/pattern/catalog/snackbar/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/snackbar/SnackbarDemo").then((m) => m.SnackbarDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/snackbar/SnackbarThumbnail").then(
      (m) => m.SnackbarThumbnail,
    ),
  sources: [
    {
      fileName: "Snackbar.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/snackbar/Snackbar.tsx?raw"),
    },
    {
      fileName: "SnackbarDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/snackbar/SnackbarDemo.tsx?raw"),
    },
  ],
};
