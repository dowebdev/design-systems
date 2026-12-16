import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const welcomeBackPattern: Pattern = {
  slug: "welcome-back",

  name: "Welcome Back",
  nameKo: "복귀 환영",
  aliases: [
    "다시 오신 것을 환영",
    "복귀 사용자",
    "그동안 바뀐 점",
    "돌아온 사용자",
    "returning user",
    "since you've been away",
  ],
  category: "leave-return",
  summary: "오랜만에 온 사람에게 그사이 바뀐 점과 하던 일을 보여 줌",
  description:
    "한동안 오지 않았던 사람이 돌아왔을 때 보여 주는 카드입니다. 그사이 그 사람과 관련해 달라진 점을 두세 줄로 알리고, 하다 만 일 하나를 이어 갈 버튼과 카드를 닫는 버튼을 둡니다.",
  tags: [...BASE_TAGS, "section", "aria-labelledby"],
  loadGuide: () => import("@/entities/pattern/catalog/welcome-back/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/welcome-back/WelcomeBackDemo").then(
      (m) => m.WelcomeBackDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/welcome-back/WelcomeBackThumbnail").then(
      (m) => m.WelcomeBackThumbnail,
    ),
  sources: [
    {
      fileName: "WelcomeBack.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/welcome-back/WelcomeBack.tsx?raw"),
    },
    {
      fileName: "WelcomeBackDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/welcome-back/WelcomeBackDemo.tsx?raw"),
    },
  ],
};
