import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Alert } from "react-native";
import { useAuth } from "./AuthContext";
import { useLocation } from "../hooks/useLocation";
import { fetchUserRideState, subscribeCycle, subscribeRide, updateCycleLocation } from "../firebase/ride";
import { lockCycle, unlockCycle } from "../firebase/cycles";
import { setupAutoLock } from "../utils/autoLock";

const RideContext = createContext(null);

export function useRide() {
  return useContext(RideContext);
}

export function RideProvider({ children }) {
  const { currentUser } = useAuth();
  const { location } = useLocation();
  const [activeCycleId, setActiveCycleId] = useState(null);
  const [activeRideId, setActiveRideId] = useState(null);
  const [activeCycle, setActiveCycle] = useState(null);
  const [activeRide, setActiveRide] = useState(null);

  const intervalRef = useRef(null);
  const autoLockCleanupRef = useRef(null);
  const cycleUnsubRef = useRef(null);
  const rideUnsubRef = useRef(null);

  function clearTracking() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  function clearSubscriptions() {
    cycleUnsubRef.current?.();
    rideUnsubRef.current?.();
    cycleUnsubRef.current = null;
    rideUnsubRef.current = null;
  }

  function stopTracking() {
    clearTracking();
    autoLockCleanupRef.current?.();
    autoLockCleanupRef.current = null;
  }

  async function hydrateState() {
    if (!currentUser) {
      setActiveCycleId(null);
      setActiveRideId(null);
      setActiveCycle(null);
      setActiveRide(null);
      stopTracking();
      clearSubscriptions();
      return;
    }

    const state = await fetchUserRideState(currentUser.uid);
    setActiveCycleId(state.activeCycleId);
    setActiveRideId(state.activeRideId);
  }

  useEffect(() => {
    hydrateState();
  }, [currentUser]);

  useEffect(() => {
    clearSubscriptions();

    if (!activeCycleId) {
      setActiveCycle(null);
      return;
    }

    cycleUnsubRef.current = subscribeCycle(activeCycleId, setActiveCycle);
    return () => cycleUnsubRef.current?.();
  }, [activeCycleId]);

  useEffect(() => {
    if (!activeRideId) {
      setActiveRide(null);
      return undefined;
    }

    rideUnsubRef.current?.();
    rideUnsubRef.current = subscribeRide(activeRideId, setActiveRide);
    return () => rideUnsubRef.current?.();
  }, [activeRideId]);

  useEffect(() => {
    stopTracking();

    if (!activeCycleId || !currentUser) {
      return undefined;
    }

    intervalRef.current = setInterval(async () => {
      if (location) {
        await updateCycleLocation(activeCycleId, location);
      }
    }, 15000);

    const hotspotIdForAutoLock = activeCycle?.hotspotId || null;
    if (activeRideId) {
      autoLockCleanupRef.current = setupAutoLock(
        activeCycleId,
        currentUser.uid,
        activeRideId,
        hotspotIdForAutoLock,
        async () => {
          Alert.alert("Ride Ended", "Your ride was auto-locked after 1 hour.");
          setActiveCycleId(null);
          setActiveRideId(null);
        }
      );
    }

    return () => {
      stopTracking();
    };
  }, [activeCycleId, activeRideId, location, currentUser, activeCycle?.hotspotId]);

  async function startRide(cycleId, hotspotId) {
    if (!currentUser) return;
    const rideId = await unlockCycle(cycleId, currentUser.uid, hotspotId);
    setActiveCycleId(cycleId);
    setActiveRideId(rideId);
  }

  async function endRide(endHotspotId) {
    if (!currentUser || !activeCycleId || !activeRideId) return;
    await lockCycle(activeCycleId, currentUser.uid, activeRideId, endHotspotId);
    setActiveCycleId(null);
    setActiveRideId(null);
    setActiveCycle(null);
    setActiveRide(null);
    stopTracking();
  }

  useEffect(() => {
    return () => {
      stopTracking();
      clearSubscriptions();
    };
  }, []);

  const value = useMemo(
    () => ({
      activeCycleId,
      activeRideId,
      activeCycle,
      activeRide,
      startRide,
      endRide,
    }),
    [activeCycleId, activeRideId, activeCycle, activeRide]
  );

  return <RideContext.Provider value={value}>{children}</RideContext.Provider>;
}
