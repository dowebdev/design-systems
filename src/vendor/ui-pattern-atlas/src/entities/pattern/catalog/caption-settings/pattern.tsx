import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const captionSettingsPattern: Pattern = {
  slug: "caption-settings",

  name: "Caption Settings",
  nameKo: "자막 설정",
  aliases: ["자막", "자막 켜기", "자막 크기", "CC", "subtitles", "closed captions"],
  category: "media",
  summary: "자막을 켜고 언어와 글자 크기를 고르는 설정",
  description:
    "영상 자막을 켜고 끄며 언어와 글자 크기를 고르는 설정입니다. 바꾸는 즉시 영상 위 자막에 반영되어 결과를 바로 확인할 수 있습니다.",
  tags: [...BASE_TAGS, "role=switch", "fieldset"],
  loadGuide: () => import("@/entities/pattern/catalog/caption-settings/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/caption-settings/CaptionSettingsDemo").then(
      (m) => m.CaptionSettingsDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/caption-settings/CaptionSettingsThumbnail").then(
      (m) => m.CaptionSettingsThumbnail,
    ),
  sources: [
    {
      fileName: "CaptionSettings.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/caption-settings/CaptionSettings.tsx?raw"),
    },
    {
      fileName: "CaptionSettingsDemo.tsx",
      role: "Usage",
      load: () => import("@/entities/pattern/catalog/caption-settings/CaptionSettingsDemo.tsx?raw"),
    },
  ],
};
