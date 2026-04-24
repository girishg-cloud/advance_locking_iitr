import { Alert } from "react-native";
import { getDistanceMeters } from "../../utils/distance";

export function getRideActions({
  ride,
  selectedHotspot,
  userLocation,
  startRide,
  endRide,
}) {
  async function handleUnlock(cycle) {
    if (!userLocation || !selectedHotspot) {
      Alert.alert("Location required", "Wait for location and hotspot selection.");
      return;
    }

    const dist = getDistanceMeters(
      userLocation.lat,
      userLocation.lng,
      selectedHotspot.latitude,
      selectedHotspot.longitude
    );

    if (dist > 30) {
      Alert.alert("Too far", "You must be within 30 meters of the hotspot to unlock a cycle.");
      return;
    }

    await startRide(cycle.id, selectedHotspot.id);
    Alert.alert("Unlocked", `Cycle ${cycle.regNo} unlocked.`);
  }

  async function handleEndRide() {
    if (!selectedHotspot?.id) {
      Alert.alert("Select hotspot", "Tap a hotspot to lock your cycle there.");
      return;
    }
    await endRide(selectedHotspot.id);
    Alert.alert("Ride completed", "Cycle locked and ride ended.");
  }

  return {
    handleUnlock,
    handleEndRide,
    hasActiveRide: Boolean(ride),
  };
}
