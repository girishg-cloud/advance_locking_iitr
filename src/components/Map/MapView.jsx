import { StyleSheet, View } from "react-native";
import MapViewNative from "react-native-maps";
import HotspotMarker from "./HotspotMarker";
import UserMarker from "./UserMarker";

const FALLBACK = { latitude: 29.8643, longitude: 77.8961, latitudeDelta: 0.01, longitudeDelta: 0.01 };

export default function MapView({ userLocation, hotspots, onHotspotClick }) {
  const initialRegion = userLocation
    ? {
        latitude: userLocation.lat,
        longitude: userLocation.lng,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : FALLBACK;

  return (
    <View style={styles.container}>
      <MapViewNative style={StyleSheet.absoluteFill} initialRegion={initialRegion} showsUserLocation>
        {userLocation && <UserMarker position={userLocation} />}

        {hotspots.map((hotspot) => (
          <HotspotMarker
            key={hotspot.id}
            hotspot={hotspot}
            onClick={() => {
              onHotspotClick?.(hotspot);
            }}
          />
        ))}
      </MapViewNative>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
