import { useEffect, useState } from "react";
import * as Location from "expo-location";

export function useLocation() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let subscription;

    async function init() {
      const enabled = await Location.hasServicesEnabledAsync();
      if (!enabled) {
        setError("Location service is disabled on device.");
        setLoading(false);
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setError("Location permission denied. Please allow location access.");
        setLoading(false);
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocation({
        lat: current.coords.latitude,
        lng: current.coords.longitude,
      });
      setLoading(false);

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 15000,
          distanceInterval: 5,
        },
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        }
      );
    }

    init().catch(() => {
      setError("Unable to get current location.");
      setLoading(false);
    });

    return () => subscription?.remove();
  }, []);

  return { location, error, loading };
}
