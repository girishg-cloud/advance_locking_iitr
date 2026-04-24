import { useEffect, useState } from "react";
import { subscribeCyclesByHotspot } from "../firebase/cycles";

export function useCycles(hotspotId) {
  const [cycles, setCycles] = useState([]);

  useEffect(() => {
    if (!hotspotId) {
      setCycles([]);
      return;
    }

    const unsub = subscribeCyclesByHotspot(hotspotId, setCycles);
    return unsub;
  }, [hotspotId]);

  return cycles;
}
