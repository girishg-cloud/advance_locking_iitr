import { useMemo, useState, useEffect } from "react";
import { Alert, Linking, StyleSheet, Text, View } from "react-native";
import Navbar from "../components/shared/Navbar";
import LoadingSpinner from "../components/shared/LoadingSpinner";
import MapView from "../components/Map/MapView";
import CycleList from "../components/Cycles/CycleList";
import ActiveRideBanner from "../components/Ride/ActiveRideBanner";
import { addEuclideanDistances } from "../utils/geojson";
import { getRideActions } from "../components/Ride/RideControls";
import { useLocation } from "../hooks/useLocation";
import { useHotspots } from "../hooks/useHotspots";
import { useRouters } from "../hooks/useRouters";
import { useCycles } from "../hooks/useCycles";
import { useRide } from "../context/RideContext";
import { COLORS, TYPO } from "../theme/theme";

const ESP_LOCK_URL = "http://10.81.39.11/";

function isHotspotOne(hotspot) {
  if (!hotspot) return false;

  const id = String(hotspot.id || "").toLowerCase();
  const name = String(hotspot.name || "").toLowerCase();

  return id === "1" || id === "geojson-1" || name.includes("hotspot 1");
}

export default function DashboardPage({ navigation }) {
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [espRideMode, setEspRideMode] = useState(false);
  const [espCycleLocation, setEspCycleLocation] = useState(null);
  const { location, error, loading } = useLocation();
  const hotspots = useHotspots();
  const cycles = useCycles(selectedHotspot?.id);
  const ride = useRide();
  const routers = useRouters();

  useEffect(() => {
    if (
      espRideMode &&
      location &&
      typeof location.lat === "number" &&
      typeof location.lng === "number"
    ) {
      setEspCycleLocation({ lat: location.lat, lng: location.lng });
    }
  }, [espRideMode, location]);

  const effectiveUserLocation = location;

  const displayedCycles = useMemo(() => {
    if (!selectedHotspot || !isHotspotOne(selectedHotspot)) {
      return cycles;
    }

    const espCycle = {
      id: "esp-cycle-hotspot-1",
      regNo: "Cycle Lock 1",
      status: "available",
      hotspotId: selectedHotspot.id,
      isLocked: true,
      espControlled: true,
      espUrl: ESP_LOCK_URL,
      currentLat: Number(espCycleLocation?.lat ?? selectedHotspot.latitude),
      currentLng: Number(espCycleLocation?.lng ?? selectedHotspot.longitude),
    };

    if (cycles.some((item) => item.id === espCycle.id || item.deviceId === "esp-lock-1")) {
      return cycles;
    }

    return [espCycle, ...cycles];
  }, [selectedHotspot, cycles, espCycleLocation]);

  const hotspotsWithDistance = useMemo(
    () => addEuclideanDistances(hotspots, effectiveUserLocation),
    [hotspots, effectiveUserLocation]
  );

  const hotspotsWithCount = useMemo(() => {
    if (!selectedHotspot) return hotspotsWithDistance;
    return hotspotsWithDistance.map((item) => ({
      ...item,
      cycleCount: item.id === selectedHotspot.id ? displayedCycles.length : item.cycleCount || 0,
    }));
  }, [hotspotsWithDistance, selectedHotspot, displayedCycles.length]);

  const actions = getRideActions({
    ride: ride.activeRide,
    selectedHotspot,
    userLocation: effectiveUserLocation,
    startRide: ride.startRide,
    endRide: ride.endRide,
  });

  useEffect(() => {
    if (
      ride.activeRide &&
      selectedHotspot &&
      effectiveUserLocation &&
      typeof effectiveUserLocation.lat === 'number' &&
      typeof effectiveUserLocation.lng === 'number' &&
      typeof selectedHotspot.latitude === 'number' &&
      typeof selectedHotspot.longitude === 'number'
    ) {
      const distance = Math.sqrt(
        Math.pow(effectiveUserLocation.lat - selectedHotspot.latitude, 2) +
        Math.pow(effectiveUserLocation.lng - selectedHotspot.longitude, 2)
      ) * 111320; // approximate meters

      if (distance < 50) { // within 50 meters
        Alert.alert(
          "Near Destination",
          `You are near ${selectedHotspot.name}. Ready to end ride?`,
          [
            { text: "End Ride", onPress: () => actions.handleEndRide() },
            { text: "Continue", style: "cancel" },
          ]
        );
      }
    }
  }, [effectiveUserLocation, selectedHotspot, ride.activeRide, actions]);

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
        <MapView
          userLocation={effectiveUserLocation}
          hotspots={hotspotsWithCount}
          activeCycle={ride.activeCycle}
          routers={routers}
          onHotspotClick={setSelectedHotspot}
        />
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
          cycles={displayedCycles}
          userActiveCycle={ride.activeCycleId}
          onRide={async (cycle) => {
            try {
              if (!cycle.espControlled) {
                await actions.handleUnlock(cycle);
                return;
              }

              if (!location || typeof location.lat !== "number" || typeof location.lng !== "number") {
                Alert.alert("Location required", "Wait for GPS location, then tap Ride.");
                return;
              }

              setEspCycleLocation({ lat: location.lat, lng: location.lng });
              setEspRideMode(true);
              await Linking.openURL(cycle.espUrl || ESP_LOCK_URL);
            } catch (e) {
              Alert.alert("Unable to start ride", e.message || "Try again.");
            }
          }}
          onPark={(cycle) => {
            if (!cycle?.espControlled) return;
            setEspRideMode(false);
            Alert.alert("Parked", "Cycle lock is now disconnected from live GPS and stays at last location.");
          }}
          onUnlock={async (cycle) => {
            try {
              if (cycle.espControlled) {
                Alert.alert("Use Ride/Park", "Tap Ride to connect to ESP lock, or Park to freeze its location.");
              } else {
                await actions.handleUnlock(cycle);
              }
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
