import { Marker } from "react-native-maps";

export default function HotspotMarker({ hotspot, onClick }) {
  return (
    <Marker
      coordinate={{ latitude: hotspot.latitude, longitude: hotspot.longitude }}
      title={hotspot.name}
      description={`${hotspot.cycleCount || 0} cycles available${
        hotspot.distanceMeters != null
          ? ` · ${Math.round(hotspot.distanceMeters)}m away`
          : ""
      }`}
      onPress={onClick}
    />
  );
}
