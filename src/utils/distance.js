export function getDistanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getEuclideanDistanceMeters(lat1, lng1, lat2, lng2) {
  const latMeters = (lat2 - lat1) * 111320;
  const lngMeters =
    (lng2 - lng1) *
    (111320 * Math.cos(((lat1 + lat2) / 2) * (Math.PI / 180)));
  return Math.sqrt(latMeters ** 2 + lngMeters ** 2);
}
