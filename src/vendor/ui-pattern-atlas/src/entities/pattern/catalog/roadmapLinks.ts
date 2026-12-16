import { PATTERNS } from "@/entities/pattern/catalog";
import { patternPath } from "@/entities/pattern/model/pattern";
import {
  comparisonSlug,
  type RoadmapEntry,
  type RoadmapTopic,
} from "@/entities/pattern/catalog/roadmap";

const patternsByName = new Map(
  PATTERNS.flatMap((pattern) =>
    [pattern.name, pattern.nameKo].map((name) => [name, pattern] as const),
  ),
);

export function patternForRoadmapEntry(topic: RoadmapTopic, entry: RoadmapEntry) {
  return PATTERNS.find(
    (pattern) =>
      pattern.category === topic.id &&
      (pattern.nameKo === entry.nameKo || pattern.name === entry.name),
  );
}

export function roadmapEntryAnchor(topic: RoadmapTopic, entry: RoadmapEntry) {
  return `${topic.id}-${comparisonSlug(entry)}`;
}

export function roadmapEntryHref(topic: RoadmapTopic, entry: RoadmapEntry) {
  const params = new URLSearchParams({ category: topic.id, q: entry.name });
  return `/roadmap?${params}#${roadmapEntryAnchor(topic, entry)}`;
}

/** Where an entry stands; pages turn it into words in their own language. */
export type RoadmapEntryStatus = "comparisonDemo" | "comparison" | "demo" | "planned";

export function roadmapEntryDestination(
  topic: RoadmapTopic,
  entry: RoadmapEntry,
): { href: string | undefined; status: RoadmapEntryStatus; hasDemo: boolean } {
  if (topic.kind === "비교") {
    const hasDemo = entry.priority === "완료";
    return {
      href: `/compare/${comparisonSlug(entry)}`,
      status: hasDemo ? "comparisonDemo" : "comparison",
      hasDemo,
    };
  }
  const pattern = patternForRoadmapEntry(topic, entry);
  if (pattern) return { href: patternPath(pattern), status: "demo", hasDemo: true };
  return { href: undefined, status: "planned", hasDemo: false };
}

/** Catalog names for comparison sides that go by another, shorter name. */
const comparisonNames: Readonly<Record<string, string>> = {
  Alert: "얼럿 다이얼로그",
  Autocomplete: "콤보박스",
  Back: "뒤로 가기",
  Badge: "배지",
  Bookmark: "찜과 북마크",
  Checkbox: "체크박스",
  Chip: "필터 칩",
  Clear: "지우기 버튼",
  Close: "닫기 버튼",
  Compose: "플로팅 액션 버튼",
  Delete: "휴지통",
  Download: "다운로드 버튼",
  Dropdown: "셀렉트",
  Edit: "인라인 편집",
  "Error Message": "인라인 오류",
  Filter: "검색 결과 필터",
  "Floating Action Button": "플로팅 액션 버튼",
  Hamburger: "햄버거",
  Kebab: "케밥",
  Like: "좋아요",
  Meatballs: "미트볼",
  "Number Stepper": "숫자 입력",
  Onboarding: "온보딩 슬라이드",
  Optional: "필수·선택 표시",
  OTP: "인증번호 입력",
  Pagination: "페이지네이션",
  Password: "비밀번호 입력",
  Picker: "날짜 선택",
  Publish: "공개 범위 설정",
  "Radio Group": "라디오 그룹",
  Rating: "별점",
  Reaction: "이모지 반응",
  Refresh: "새로고침 버튼",
  Required: "필수·선택 표시",
  Review: "리뷰",
  Save: "찜과 북마크",
  "Save Draft": "자동 저장 표시",
  Search: "검색창",
  "Search Suggestion": "검색어 추천",
  Share: "공유 시트",
  "Show Password": "비밀번호 입력",
  Sort: "검색 결과 정렬",
  "Step Indicator": "스테퍼",
  "Subscribe to Notifications": "알림 설정",
  "Top Bar": "상단 내비게이션",
  Wishlist: "찜과 북마크",
  "Zoom In": "확대·축소 버튼",
};

export function findPatternByTerm(term: string) {
  return patternsByName.get(term) ?? patternsByName.get(comparisonNames[term] ?? "");
}
