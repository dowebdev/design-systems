// UI 패턴 영역의 페이지 목록. 정적 호스팅에서 새로고침·직접 접속해도 열리도록 주소마다 HTML 을 만들고,
// 검색엔진·링크 미리보기용으로 페이지마다 제목·설명과 JavaScript 없이 읽히는 요약을 함께 만든다.
import { PATTERNS } from "@/entities/pattern/catalog";
import { COMPARISON_TOPIC, ROADMAP_PATTERN_TOPICS, comparisonSlug } from "@/entities/pattern/catalog/roadmap";
import { PATTERN_CATEGORIES } from "@/entities/pattern/model/category";
import { patternPath } from "@/entities/pattern/model/pattern";
import { MESSAGES } from "@/shared/i18n/messages";
import { GUIDES } from "@/widgets/situation-guide/model/guides";

import { SITE } from "../catalog.config";

export const ATLAS_BASE = "/ui-pattern";
const SITE_NAME = "UI 패턴";

export interface AtlasLink {
  readonly href: string;
  readonly label: string;
}

export interface AtlasSection {
  readonly heading: string;
  readonly items?: readonly string[];
  readonly links?: readonly AtlasLink[];
}

export interface AtlasPage {
  /** `/ui-pattern/` 뒤에 붙는 주소. 빈 문자열은 첫 화면(목록)이다. */
  readonly path: string;
  readonly title: string;
  readonly description: string;
  /** JavaScript 없이 읽히는 본문. 화면에는 원본 앱이 대신 그린다. */
  readonly heading: string;
  readonly lead?: string;
  readonly sections: readonly AtlasSection[];
}

const href = (path: string) => `${ATLAS_BASE}${path}/`;
const ko = MESSAGES.ko;

async function patternPages(): Promise<AtlasPage[]> {
  return Promise.all(
    PATTERNS.map(async (pattern) => {
      const guide = await pattern.loadGuide();
      const sections: AtlasSection[] = [
        { heading: "다른 이름", items: [pattern.aliases.join(", ")] },
        { heading: "When to use", items: guide.whenToUse },
        { heading: "When not to use", items: guide.whenNotToUse },
        {
          heading: "Alternatives",
          items: guide.alternatives.filter((a) => !a.slug).map((a) => `${a.name} — ${a.reason}`),
          links: guide.alternatives
            .filter((a) => a.slug)
            .map((a) => {
              const target = PATTERNS.find((p) => p.slug === a.slug);
              return { href: href(target ? patternPath(target) : `/patterns/${a.slug}`), label: `${a.name} — ${a.reason}` };
            }),
        },
        { heading: "Accessibility", items: guide.accessibility },
      ];
      if (guide.origin) sections.splice(1, 0, { heading: "이름의 유래", items: [guide.origin] });
      return {
        path: patternPath(pattern).slice(1),
        title: `${pattern.nameKo} ${pattern.name}`,
        description: pattern.description,
        heading: `${pattern.nameKo} (${pattern.name})`,
        lead: pattern.description,
        sections,
      };
    }),
  );
}

function indexPage(): AtlasPage {
  return {
    path: "",
    title: "UI 패턴 사전",
    description:
      "UI Pattern Atlas(MIT)를 옮겨 온 참고용 UI 패턴 사전. 인터랙티브 미리보기와 선택 기준, React · TypeScript · Tailwind CSS 코드.",
    heading: "UI 패턴 사전",
    lead: `패턴 ${PATTERNS.length}개를 주제별로 모았습니다.`,
    sections: PATTERN_CATEGORIES.map((category) => ({
      heading: category.labelKo,
      links: PATTERNS.filter((p) => p.category === category.id).map((p) => ({
        href: href(patternPath(p)),
        label: `${p.nameKo} ${p.name} — ${p.summary}`,
      })),
    })).filter((section) => section.links.length > 0),
  };
}

function roadmapPage(): AtlasPage {
  return {
    path: "roadmap",
    title: "전체 주제",
    description: "카탈로그의 패턴과 구현 예정 항목을 주제별로 찾아보세요.",
    heading: "전체 주제",
    sections: ROADMAP_PATTERN_TOPICS.map((topic) => ({
      heading: topic.nameKo,
      items: topic.entries.map((entry) => `${entry.nameKo} ${entry.name} — ${entry.description}`),
    })),
  };
}

function comparisonPages(): AtlasPage[] {
  const entries = COMPARISON_TOPIC?.entries ?? [];
  return [
    {
      path: "compare",
      title: "헷갈리는 UI",
      description: "비슷하게 보이는 UI의 동작과 선택 기준을 비교해 보세요.",
      heading: "헷갈리는 UI",
      sections: [
        {
          heading: "비교",
          links: entries.map((entry) => ({ href: href(`/compare/${comparisonSlug(entry)}`), label: `${entry.nameKo} — ${entry.description}` })),
        },
      ],
    },
    ...entries.map((entry) => ({
      path: `compare/${comparisonSlug(entry)}`,
      title: `${entry.nameKo} 비교`,
      description: entry.description,
      heading: `${entry.nameKo} (${entry.name})`,
      lead: entry.description,
      sections: [],
    })),
  ];
}

function guidePages(): AtlasPage[] {
  // 가이드마다 문구 구조가 조금씩 달라 제목·진입 문구·단계만 골라 쓴다.
  const guides = GUIDES.map((guide) => {
    const text = ko[guide.messages] as { title?: string; entry?: string; steps?: readonly string[] };
    return { guide, text: { title: text.title ?? "", entry: text.entry ?? "", steps: text.steps ?? [] } };
  });
  return [
    {
      path: "guides",
      title: "사용 흐름",
      description: "실제 서비스 흐름 안에서 어떤 패턴을 고를지 단계별로 비교합니다.",
      heading: "사용 흐름",
      sections: [
        { heading: "흐름", links: guides.map(({ guide, text }) => ({ href: href(guide.path), label: `${text.entry} — ${text.title}` })) },
      ],
    },
    ...guides.map(({ guide, text }) => ({
      path: guide.path.slice(1),
      title: `${text.entry} · ${text.title}`,
      description: `${text.entry}: ${text.steps.join(" → ")}`,
      heading: text.title,
      lead: text.steps.join(" → "),
      sections: [],
    })),
  ];
}

export async function atlasPages(): Promise<AtlasPage[]> {
  return [indexPage(), ...(await patternPages()), roadmapPage(), ...comparisonPages(), ...guidePages()];
}

export function pageTitle(page: AtlasPage): string {
  return page.path === "" ? `${page.title} · ${SITE.name}` : `${page.title} · ${SITE_NAME} · ${SITE.name}`;
}
