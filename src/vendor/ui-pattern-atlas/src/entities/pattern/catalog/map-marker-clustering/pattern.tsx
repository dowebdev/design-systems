import { BASE_TAGS, type Pattern } from "@/entities/pattern/model/pattern";

export const mapMarkerClusteringPattern: Pattern = {
  slug: "map-marker-clustering",
  name: "Map Marker Clustering",
  nameKo: "지도 마커 묶기",
  aliases: [
    "지도 클러스터링",
    "마커 클러스터링",
    "핀 묶기",
    "marker clustering",
    "clustered pins",
    "map clusters",
  ],
  category: "search-discovery",
  summary: "가까운 매장을 개수로 묶고 확대해 개별 위치 확인",
  description:
    "가까운 매장은 지도에서 하나의 숫자로 표시합니다. 묶음을 누르면 해당 지역이 확대되고, 개별 핀을 눌러 매장 이름을 확인할 수 있습니다. 전체 지도로 돌아가면 매장들이 다시 묶입니다.",
  tags: [...BASE_TAGS, "Map", "Clustering"],
  loadGuide: () =>
    import("@/entities/pattern/catalog/map-marker-clustering/guide").then((m) => m.guide),
  loadPreview: () =>
    import("@/entities/pattern/catalog/map-marker-clustering/MapMarkerClusteringDemo").then(
      (m) => m.MapMarkerClusteringDemo,
    ),
  loadThumbnail: () =>
    import("@/entities/pattern/catalog/map-marker-clustering/MapMarkerClusteringThumbnail").then(
      (m) => m.MapMarkerClusteringThumbnail,
    ),
  sources: [
    {
      fileName: "MapMarkerClustering.tsx",
      role: "Component",
      load: () => import("@/shared/ui/patterns/map-marker-clustering/MapMarkerClustering.tsx?raw"),
    },
    {
      fileName: "MapMarkerClusteringDemo.tsx",
      role: "Usage",
      load: () =>
        import("@/entities/pattern/catalog/map-marker-clustering/MapMarkerClusteringDemo.tsx?raw"),
    },
  ],
};
