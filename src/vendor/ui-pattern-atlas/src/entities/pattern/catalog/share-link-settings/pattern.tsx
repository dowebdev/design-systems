import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const shareLinkSettingsPattern: Pattern = {
  slug: "share-link-settings",

  name: "Share Link Settings",
  nameKo: "공유 링크 권한·만료 설정",
  aliases: [
    "공유 링크 만료",
    "공유 권한 설정",
    "보기 전용 링크",
    "link expiration",
    "share permissions",
    "view-only link",
  ],
  category: "reaction-share",
  summary: "같은 링크의 열람·편집 권한과 만료 결과를 받는 사람 화면에서 확인",
  description:
    "문서 링크를 만들고 열람 또는 편집 권한과 유효 기간을 설정합니다. 받는 사람 화면에서 편집 가능 여부를 확인하고, 링크를 만료시켜 같은 주소의 접근 결과를 확인합니다. 데모의 문서와 권한은 이 브라우저에 저장됩니다.",
  tags: [...BASE_TAGS, "Sharing", "Permissions"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/share-link-settings/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/share-link-settings/ShareLinkSettingsDemo").then(
      (m) => m.ShareLinkSettingsDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/share-link-settings/ShareLinkSettingsThumbnail").then(
      (m) => m.ShareLinkSettingsThumbnail,
    ),
  sources: [
    {
      fileName: "ShareLinkSettings.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/share-link-settings/ShareLinkSettings.tsx?raw"),
    },
    {
      fileName: "ShareLinkSettingsDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/share-link-settings/ShareLinkSettingsDemo.tsx?raw"),
    },
  ],
};
