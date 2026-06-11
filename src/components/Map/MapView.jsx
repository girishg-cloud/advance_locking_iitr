import React from "react";
import { StyleSheet, View } from "react-native";
import MapViewNative, { Polygon, Polyline } from "react-native-maps";
import HotspotMarker from "./HotspotMarker";
import UserMarker from "./UserMarker";
import CycleMarker from "./CycleMarker";
import RouterMarker from "./RouterMarker";
import { geoJsonGeometryToCoordinates } from "../../utils/geojson";

const FALLBACK = { latitude: 29.8643, longitude: 77.8961, latitudeDelta: 0.01, longitudeDelta: 0.01 };

export default function MapView({ userLocation, hotspots, activeCycle, routers, onHotspotClick }) {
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

        {activeCycle && <CycleMarker cycle={activeCycle} />}

        {routers?.filter(router => router.ip === "10.81.39.11").map((router) => (
          <React.Fragment key={router.id}>
            {Array.isArray(router.path) && router.path.length > 1 && (
              <Polyline
                coordinates={router.path.map(p => ({ latitude: p.lat, longitude: p.lng }))}
                strokeColor="#FF0000"
                strokeWidth={3}
              />
            )}
            <RouterMarker router={router} />
          </React.Fragment>
        ))}

        {hotspots?.map((hotspot) => {
          const marker = (
            <HotspotMarker
              key={`${hotspot.id}-marker`}
              hotspot={hotspot}
              onClick={() => onHotspotClick?.(hotspot)}
            />
          );

          if (!hotspot.geometry) {
            return marker;
          }

          return [
            <Polygon
              key={`${hotspot.id}-polygon`}
              coordinates={geoJsonGeometryToCoordinates(hotspot.geometry)}
              fillColor="rgba(52, 168, 83, 0.18)"
              strokeColor="#34A853"
              strokeWidth={2}
              tappable
              onPress={() => onHotspotClick?.(hotspot)}
            />,
            marker,
          ];
        })}
      </MapViewNative>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
