// 사이트 테마(<html data-theme>, localStorage 'theme')를 원본 앱 안에서 읽고 바꾼다.
// 원본의 useTheme 은 자기 저장 키를 따로 써서, 사이트 헤더의 테마 버튼과 어긋나기 때문에 대신 쓴다.
import { useSyncExternalStore } from "react";

export type SiteTheme = "light" | "dark";

const root = () => document.documentElement;

function current(): SiteTheme {
  const theme = root().dataset.theme;
  if (theme === "light" || theme === "dark") return theme;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  // 사이트 헤더의 테마 버튼이 data-theme 를 바꾸면 따라간다.
  const observer = new MutationObserver(onChange);
  observer.observe(root(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useSiteTheme() {
  const resolved = useSyncExternalStore(subscribe, current, () => "light" as const);

  function toggle() {
    const next: SiteTheme = current() === "dark" ? "light" : "dark";
    root().dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // 저장이 막혀도 이번 화면에는 적용된다.
    }
  }

  return { resolved, toggle };
}
