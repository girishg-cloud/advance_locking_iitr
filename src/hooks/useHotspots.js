import { useEffect, useState } from "react";
import { subscribeHotspots } from "../firebase/hotspots";

export function useHotspots() {
  const [hotspots, setHotspots] = useState([]);

  useEffect(() => {
    const unsub = subscribeHotspots(setHotspots);
    return unsub;
  }, []);

  return hotspots;
}
