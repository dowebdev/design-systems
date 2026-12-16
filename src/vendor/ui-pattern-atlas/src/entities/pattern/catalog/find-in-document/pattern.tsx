import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const findInDocumentPattern: Pattern = {
  slug: "find-in-document",

  name: "Find in Document",
  nameKo: "문서 안에서 찾기",
  aliases: [
    "문서 내 검색",
    "페이지 내 찾기",
    "PDF 검색",
    "find in page",
    "search within document",
    "next match",
  ],
  category: "search-discovery",
  summary: "문서 전체에서 일치하는 단어를 찾아 페이지 사이로 이동",
  description:
    "검색어를 입력하면 문서 전체의 일치 건수와 현재 순번을 보여 줍니다. 이전·다음 버튼이나 Enter·Shift+Enter로 같은 페이지의 다음 단어나 다른 페이지의 일치 위치로 이동합니다.",
  tags: [...BASE_TAGS, "Search", "Document"],
  loadGuide: () => import("@/entities/pattern/catalog/find-in-document/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/find-in-document/FindInDocumentDemo").then(
      (m) => m.FindInDocumentDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/find-in-document/FindInDocumentThumbnail").then(
      (m) => m.FindInDocumentThumbnail,
    ),
  sources: [
    {
      fileName: "FindInDocument.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/find-in-document/FindInDocument.tsx?raw"),
    },
    {
      fileName: "FindInDocumentDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/find-in-document/FindInDocumentDemo.tsx?raw"),
    },
  ],
};
