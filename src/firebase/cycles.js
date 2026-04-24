import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";

export function subscribeCyclesByHotspot(hotspotId, handler) {
  const q = query(collection(db, "cycles"), where("hotspotId", "==", hotspotId));
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    handler(data);
  });
}

export async function createCycle({ regNo, deviceId, hotspotId }) {
  return addDoc(collection(db, "cycles"), {
    regNo,
    deviceId,
    isLocked: true,
    hotspotId,
    command: null,
    status: "available",
    currentUserId: null,
    lastSeen: null,
    currentLat: null,
    currentLng: null,
  });
}

export async function unlockCycle(cycleId, userId, startHotspotId = null) {
  const cycleRef = doc(db, "cycles", cycleId);
  await updateDoc(cycleRef, {
    command: "unlock",
    status: "in_use",
    currentUserId: userId,
    isLocked: false,
  });

  const rideRef = await addDoc(collection(db, "rides"), {
    userId,
    cycleId,
    startTime: serverTimestamp(),
    endTime: null,
    startHotspotId,
    endHotspotId: null,
    status: "active",
  });

  await updateDoc(doc(db, "users", userId), {
    activeCycleId: cycleId,
    activeRideId: rideRef.id,
  });

  return rideRef.id;
}

export async function lockCycle(cycleId, userId, rideId, hotspotId) {
  await updateDoc(doc(db, "cycles", cycleId), {
    command: "lock",
    status: "available",
    currentUserId: null,
    isLocked: true,
    hotspotId,
  });

  await updateDoc(doc(db, "rides", rideId), {
    endTime: serverTimestamp(),
    status: "completed",
    endHotspotId: hotspotId,
  });

  await updateDoc(doc(db, "users", userId), {
    activeCycleId: null,
    activeRideId: null,
  });
}

export function isCycleOffline(cycle) {
  if (!cycle?.lastSeen?.toMillis) return true;
  return Date.now() - cycle.lastSeen.toMillis() > 30000;
}
