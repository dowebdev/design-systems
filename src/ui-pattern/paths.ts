// UI 패턴 영역의 주소 목록. 정적 호스팅에서 새로고침·직접 접속해도 열리도록 주소마다 HTML 을 만든다.
import { PATTERNS } from "@/entities/pattern/catalog";
import { COMPARISON_TOPIC, comparisonSlug } from "@/entities/pattern/catalog/roadmap";
import { patternPath } from "@/entities/pattern/model/pattern";

export const ATLAS_BASE = "/ui-pattern";

/** 원본 app/router/routes.tsx 의 흐름 가이드 주소. 원본에 가이드가 늘면 여기에도 더한다. */
const GUIDE_PATHS = [
  "guides",
  "guides/sneaker-checkout",
  "guides/hotel-booking",
  "guides/send-money",
  "guides/promo-mail-cleanup",
  "guides/keyboard-search",
  "guides/running-club-signup",
  "guides/library-notifications",
  "guides/studio-search",
  "guides/sell-used-item",
  "guides/sign-in-code",
  "guides/playlist-order",
  "guides/budget-app-start",
];

/** `/ui-pattern/` 뒤에 붙는 주소들. 빈 문자열은 목록(첫 화면)이다. */
export function atlasPaths(): string[] {
  return [
    "",
    ...PATTERNS.map((p) => patternPath(p).slice(1)),
    "roadmap",
    "compare",
    ...(COMPARISON_TOPIC?.entries ?? []).map((entry) => `compare/${comparisonSlug(entry)}`),
    ...GUIDE_PATHS,
  ];
}
