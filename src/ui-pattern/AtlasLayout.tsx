// 원본 app/layout/RootLayout.tsx (UI Pattern Atlas, MIT) 을 이 사이트에 맞게 고친 것.
// 바뀐 점: 원본 헤더 대신 사이트 헤더(SiteHeader.astro)를 쓰고, 패턴 검색·모바일 메뉴는 그 아래 줄로 옮김.
// 언어 전환·canonical 제거, 테마는 사이트 설정 공유(useSiteTheme), 바닥글에 출처·라이선스 표기.
import { useEffect, type CSSProperties } from "react";
import { Link, Outlet, ScrollRestoration, useLocation, useMatch } from "react-router";

import { findPatternBySlug } from "@/entities/pattern/catalog";
import { catalogCategoryHref } from "@/entities/pattern/catalog/roadmap";
import { PatternCommandPalette } from "@/features/search-patterns/ui/PatternCommandPalette";
import { useMessages } from "@/shared/i18n/messages";
import { buttonClassName } from "@/shared/ui/primitives/Button";
import { textLinkClassName } from "@/shared/ui/primitives/textLink";

import { MobileNavigation } from "@/app/layout/MobileNavigation";

import { SITE } from "../catalog.config";
import { useSiteTheme } from "./useSiteTheme";

const REPOSITORY_URL = "https://github.com/ydj515/ui-pattern-atlas";
const LICENSE_URL = `${REPOSITORY_URL}/blob/main/LICENSE`;

/** Where the small-screen back button on a detail page goes: the results it came from, or its topic. */
function backHref(state: unknown, category: string): string {
  const returnSearch =
    state && typeof state === "object" && "returnSearch" in state ? state.returnSearch : undefined;
  return typeof returnSearch === "string" && returnSearch.startsWith("?")
    ? `/${returnSearch}`
    : catalogCategoryHref(category);
}

export function AtlasLayout() {
  const theme = useSiteTheme();
  const messages = useMessages();
  // The catalog has its own search field, so it only needs the palette shortcut.
  const { pathname, state } = useLocation();
  // 앱 안에서 페이지를 옮겨도 탭 제목이 따라가게 한다. 첫 화면의 제목은 빌드 때 HTML 에 들어 있다.
  useEffect(() => {
    const pattern = findPatternBySlug(pathname.match(/^\/(?:patterns|concepts)\/([^/]+)/)?.[1] ?? "");
    document.title = pattern
      ? `${pattern.nameKo} ${pattern.name} · UI 패턴 · ${SITE.name}`
      : pathname === "/" || pathname === ""
        ? `UI 패턴 사전 · ${SITE.name}`
        : document.title;
  }, [pathname]);
  const isCatalog = pathname === "/";
  // On small screens a pattern page adds a back button and shortens the name to fit.
  const patternMatch = useMatch("/patterns/:slug");
  const conceptMatch = useMatch("/concepts/:slug");
  const detail = findPatternBySlug((patternMatch ?? conceptMatch)?.params.slug ?? "");

  return (
    // 사이트 헤더는 붙박이가 아니므로, 원본이 작은 화면에서 헤더 높이만큼 내려 두던 붙는 메뉴를 맨 위에 붙인다.
    <div
      className="site-layout flex min-h-[calc(100dvh-var(--header-h,56px)-1px)] flex-col"
      style={{ "--mobile-header-height": "0px", "--visible-header-height": "0px" } as CSSProperties}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-paper focus:px-4 focus:py-2 focus:shadow-overlay"
      >
        {messages.site.skipToContent}
      </a>
      {/* 사이트 헤더 아래의 이 영역 전용 줄: 영역 이름, 패턴 검색(Ctrl K), 작은 화면 메뉴 */}
      <div className="border-b border-rule bg-paper">
        <div className="mx-auto flex h-12 max-w-page items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-1">
            {detail ? (
              <Link
                to={backHref(state, detail.category)}
                aria-label={messages.nav.back}
                className={`-ml-2 sm:hidden ${buttonClassName("icon")} min-h-11 min-w-11`}
              >
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-5">
                  <path d="M12.2 4.8a1 1 0 0 1 0 1.4L8.4 10l3.8 3.8a1 1 0 0 1-1.4 1.4l-4.5-4.5a1 1 0 0 1 0-1.4l4.5-4.5a1 1 0 0 1 1.4 0Z" />
                </svg>
              </Link>
            ) : null}
            <Link to="/" className="truncate text-body-sm font-semibold">
              UI 패턴 사전
            </Link>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <PatternCommandPalette showTrigger={!isCatalog} />
            <MobileNavigation
              key={pathname}
              repositoryUrl={REPOSITORY_URL}
              theme={theme.resolved}
              onToggleTheme={theme.toggle}
            />
          </div>
        </div>
      </div>
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-rule">
        {/* On small screens the floating back-to-top button sits over the right edge. */}
        <p className="mx-auto max-w-page py-8 pr-18 pl-4 text-caption text-graphite sm:px-6">
          이 영역은{" "}
          <a href={REPOSITORY_URL} className={textLinkClassName}>
            UI Pattern Atlas
          </a>
          (MIT, © ydj515)를 참고용으로 옮긴 것입니다. 원본 라이선스는{" "}
          <a href={LICENSE_URL} className={textLinkClassName}>
            LICENSE
          </a>
          에 있습니다.
        </p>
      </footer>
      {/* Fresh deep links share the router key "default". Keep their saved positions distinct. */}
      <ScrollRestoration
        getKey={(location) =>
          location.key === "default" && location.hash
            ? `${location.pathname}${location.search}${location.hash}`
            : location.key
        }
      />
    </div>
  );
}
