import { Marker } from "react-native-maps";

export default function UserMarker({ position }) {
  if (!position) return null;

  return (
    <Marker
      coordinate={{ latitude: position.lat, longitude: position.lng }}
      title="You"
      pinColor="#1A73E8"
    />
  );
}
