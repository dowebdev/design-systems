import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const footerPattern: Pattern = {
  slug: "footer",

  name: "Footer",
  nameKo: "푸터",
  aliases: ["바닥글", "하단 정보", "사업자 정보", "site footer", "page footer"],
  category: "navigation",
  summary: "페이지 끝의 사이트 링크, 회사 정보 모음",
  description:
    "페이지 맨 아래에 약관과 고객센터 링크, 사업자 정보, 저작권 문구를 모아 두는 패턴입니다. 긴 사업자 정보는 접어 두었다가 필요할 때 펼칩니다.",
  tags: [...BASE_TAGS, "footer", "aria-expanded"],
  loadGuide: () => import("@/entities/pattern/catalog/footer/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/footer/FooterDemo").then((m) => m.FooterDemo),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/footer/FooterThumbnail").then((m) => m.FooterThumbnail),
  sources: [
    {
      fileName: "Footer.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/footer/Footer.tsx?raw"),
    },
    {
      fileName: "FooterDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/footer/FooterDemo.tsx?raw"),
    },
  ],
};
