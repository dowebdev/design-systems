// /ui-pattern/ 아래에서 원본 UI Pattern Atlas 앱을 그대로 띄운다. 원본 main.tsx 의 역할을 대신한다.
// 한국어만 쓰므로 언어 판별·자동 이동은 하지 않는다.
import "@/app/styles/global.css";
import "./atlas-overrides.css";

import { StrictMode } from "react";
import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router";

import { routes as atlasRoutes } from "@/app/router/routes";
import { LocaleProvider } from "@/shared/i18n/locale";

import { AtlasCatalogPage } from "./AtlasCatalogPage";
import { AtlasLayout } from "./AtlasLayout";
import { ATLAS_BASE } from "./paths";

// 원본 라우트에서 바깥 틀(RootLayout)을 이 사이트용 AtlasLayout 으로 바꾼다.
// 목록(첫 화면)은 위쪽을 공용 PageHero 로 바꾼 AtlasCatalogPage 로 바꾼다.
const routes: RouteObject[] = atlasRoutes.map((route) =>
  route.path === "/"
    ? {
        ...route,
        element: <AtlasLayout />,
        children: route.children?.map((child) => (child.index ? { ...child, element: <AtlasCatalogPage /> } : child)),
      }
    : route,
);

let router: ReturnType<typeof createBrowserRouter> | undefined;

export default function AtlasApp() {
  router ??= createBrowserRouter(routes, { basename: ATLAS_BASE });
  return (
    <StrictMode>
      <LocaleProvider locale="ko">
        <RouterProvider router={router} />
      </LocaleProvider>
    </StrictMode>
  );
}
