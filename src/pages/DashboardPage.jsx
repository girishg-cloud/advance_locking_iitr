import { useMemo, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import Navbar from "../components/shared/Navbar";
import LoadingSpinner from "../components/shared/LoadingSpinner";
import MapView from "../components/Map/MapView";
import CycleList from "../components/Cycles/CycleList";
import ActiveRideBanner from "../components/Ride/ActiveRideBanner";
import { getRideActions } from "../components/Ride/RideControls";
import { useLocation } from "../hooks/useLocation";
import { useHotspots } from "../hooks/useHotspots";
import { useCycles } from "../hooks/useCycles";
import { useRide } from "../context/RideContext";
import { COLORS, TYPO } from "../theme/theme";

export default function DashboardPage({ navigation }) {
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const { location, error, loading } = useLocation();
  const hotspots = useHotspots();
  const cycles = useCycles(selectedHotspot?.id);
  const ride = useRide();

  const hotspotsWithCount = useMemo(() => {
    if (!selectedHotspot) return hotspots;
    return hotspots.map((item) => ({
      ...item,
      cycleCount: item.id === selectedHotspot.id ? cycles.length : item.cycleCount || 0,
    }));
  }, [hotspots, selectedHotspot, cycles.length]);

  const actions = getRideActions({
    ride: ride.activeRide,
    selectedHotspot,
    userLocation: location,
    startRide: ride.startRide,
    endRide: ride.endRide,
  });

  if (loading) {
    return <LoadingSpinner label="Fetching location and map..." />;
  }

  return (
    <View style={styles.root}>
      <Navbar onAdminPress={() => navigation.navigate("Admin")} />

      {error ? (
        <View style={styles.warningWrap}>
          <Text style={styles.warning}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.mapWrap}>
        <MapView userLocation={location} hotspots={hotspotsWithCount} onHotspotClick={setSelectedHotspot} />
      </View>

      {ride.activeRide && (
        <ActiveRideBanner
          cycleRegNo={ride.activeCycle?.regNo}
          startTime={ride.activeRide?.startTime}
          onEndRide={async () => {
            try {
              await actions.handleEndRide();
            } catch (e) {
              Alert.alert("Unable to end ride", e.message || "Try again.");
            }
          }}
        />
      )}

      {selectedHotspot && (
        <CycleList
          hotspot={selectedHotspot}
          cycles={cycles}
          userActiveCycle={ride.activeCycleId}
          onUnlock={async (cycle) => {
            try {
              await actions.handleUnlock(cycle);
            } catch (e) {
              Alert.alert("Unable to unlock", e.message || "Try again.");
            }
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  warningWrap: {
    backgroundColor: "#FDEDEA",
    marginHorizontal: 12,
    marginTop: 8,
    borderRadius: 10,
    padding: 10,
  },
  warning: {
    color: COLORS.danger,
    fontFamily: TYPO.body,
  },
  mapWrap: {
    flex: 1,
  },
});
