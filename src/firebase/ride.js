import { doc, getDoc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "./config";

export function subscribeRide(rideId, handler) {
  return onSnapshot(doc(db, "rides", rideId), (snap) => {
    if (snap.exists()) {
      handler({ id: snap.id, ...snap.data() });
      return;
    }
    handler(null);
  });
}

export function subscribeCycle(cycleId, handler) {
  return onSnapshot(doc(db, "cycles", cycleId), (snap) => {
    if (snap.exists()) {
      handler({ id: snap.id, ...snap.data() });
      return;
    }
    handler(null);
  });
}

export async function fetchUserRideState(uid) {
  const userSnap = await getDoc(doc(db, "users", uid));
  if (!userSnap.exists()) {
    return { activeCycleId: null, activeRideId: null };
  }
  const user = userSnap.data();
  return {
    activeCycleId: user.activeCycleId || null,
    activeRideId: user.activeRideId || null,
  };
}

export function updateCycleLocation(cycleId, location) {
  return updateDoc(doc(db, "cycles", cycleId), {
    currentLat: location.lat,
    currentLng: location.lng,
  });
}
