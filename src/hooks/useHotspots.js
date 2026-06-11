import { useEffect, useMemo, useState } from "react";
import { subscribeHotspots } from "../firebase/hotspots";
import defaultHotspotsGeojson from "../locations/itsHotspotsGeojson";
import { parseGeojsonHotspots } from "../utils/geojson";

export function useHotspots() {
  const localHotspots = useMemo(() => parseGeojsonHotspots(defaultHotspotsGeojson), []);
  const [hotspots, setHotspots] = useState(localHotspots);

  useEffect(() => {
    const unsub = subscribeHotspots((data) => {
      setHotspots(data.length ? data : localHotspots);
    });
    return unsub;
  }, [localHotspots]);

  return hotspots;
}
