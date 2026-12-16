// 원본 app/layout/RootLayout.tsx (UI Pattern Atlas, MIT) 을 이 사이트에 맞게 고친 것.
// 바뀐 점: 원본 헤더를 빼고 사이트 헤더(SiteHeader.astro) 하나만 쓴다. 패턴 검색 창은 Ctrl K 단축키로만 연다.
// 언어 전환·canonical 제거, 테마는 사이트 헤더가 관리(<html data-theme>), 바닥글에 출처·라이선스 표기.
import { useEffect, type CSSProperties } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router";

import { findPatternBySlug } from "@/entities/pattern/catalog";
import { PatternCommandPalette } from "@/features/search-patterns/ui/PatternCommandPalette";
import { useMessages } from "@/shared/i18n/messages";
import { textLinkClassName } from "@/shared/ui/primitives/textLink";

import { SITE } from "../catalog.config";

const REPOSITORY_URL = "https://github.com/ydj515/ui-pattern-atlas";
const LICENSE_URL = `${REPOSITORY_URL}/blob/main/LICENSE`;

export function AtlasLayout() {
  const messages = useMessages();
  const { pathname } = useLocation();
  // 앱 안에서 페이지를 옮겨도 탭 제목이 따라가게 한다. 첫 화면의 제목은 빌드 때 HTML 에 들어 있다.
  useEffect(() => {
    const pattern = findPatternBySlug(pathname.match(/^\/(?:patterns|concepts)\/([^/]+)/)?.[1] ?? "");
    document.title = pattern
      ? `${pattern.nameKo} ${pattern.name} · UI 패턴 · ${SITE.name}`
      : pathname === "/" || pathname === ""
        ? `UI 패턴 사전 · ${SITE.name}`
        : document.title;
  }, [pathname]);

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
      {/* 패턴 검색 창(Ctrl K)은 단축키로만 연다. 위쪽 줄은 두지 않는다 (사이트 헤더 하나로 통일) */}
      <PatternCommandPalette showTrigger={false} />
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
