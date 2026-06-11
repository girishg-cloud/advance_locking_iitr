import { Marker } from "react-native-maps";

export default function CycleMarker({ cycle, onClick }) {
  if (
    !cycle ||
    typeof cycle.currentLat !== 'number' ||
    typeof cycle.currentLng !== 'number'
  ) return null;

  return (
    <Marker
      coordinate={{ latitude: cycle.currentLat, longitude: cycle.currentLng }}
      title={`Cycle ${cycle.regNo}`}
      description="Your active cycle"
      onPress={onClick}
    />
  );
}
