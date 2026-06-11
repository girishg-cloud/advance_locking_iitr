import { getEuclideanDistanceMeters } from "./distance";

export function parseGeojsonHotspots(geojson) {
  if (!geojson?.features?.length) return [];

  return geojson.features
    .map((feature, index) => {
      const center = getFeatureCenter(feature.geometry);
      if (!center) return null;

      const featureId = feature.properties?.id ?? index;
      return {
        id: `geojson-${featureId}`,
        name: feature.properties?.name ?? `Hotspot ${featureId}`,
        latitude: center.latitude,
        longitude: center.longitude,
        geometry: feature.geometry,
        cycleCount: 0,
      };
    })
    .filter(Boolean);
}

export function addEuclideanDistances(hotspots, location) {
  if (!location) return hotspots;

  return hotspots.map((hotspot) => ({
    ...hotspot,
    distanceMeters: getEuclideanDistanceMeters(
      location.lat,
      location.lng,
      hotspot.latitude,
      hotspot.longitude
    ),
  }));
}

export function geoJsonGeometryToCoordinates(geometry) {
  if (!geometry || !geometry.type || !geometry.coordinates) return [];

  if (geometry.type === "Polygon") {
    return geometry.coordinates[0].map(([longitude, latitude]) => ({ latitude, longitude }));
  }

  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates[0][0].map(([longitude, latitude]) => ({ latitude, longitude }));
  }

  return [];
}

function getFeatureCenter(geometry) {
  const coordinates = getFeatureCoordinates(geometry);
  if (!coordinates.length) return null;

  const totals = coordinates.reduce(
    (acc, [longitude, latitude]) => ({
      latitude: acc.latitude + latitude,
      longitude: acc.longitude + longitude,
      count: acc.count + 1,
    }),
    { latitude: 0, longitude: 0, count: 0 }
  );

  return {
    latitude: totals.latitude / totals.count,
    longitude: totals.longitude / totals.count,
  };
}

function getFeatureCoordinates(geometry) {
  if (!geometry || !geometry.type || !geometry.coordinates) return [];

  if (geometry.type === "Polygon") {
    return geometry.coordinates[0] || [];
  }

  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates[0]?.[0] || [];
  }

  return [];
}
