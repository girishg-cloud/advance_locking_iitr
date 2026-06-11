import { Marker } from "react-native-maps";

export default function RouterMarker({ router }) {
  if (
    !router ||
    typeof router.latitude !== 'number' ||
    typeof router.longitude !== 'number'
  ) return null;

  return (
    <Marker
      coordinate={{ latitude: router.latitude, longitude: router.longitude }}
      title={`Router ${router.ip || router.id}`}
      description="Router location"
    />
  );
}
