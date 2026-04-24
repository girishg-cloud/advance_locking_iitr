import { lockCycle } from "../firebase/cycles";

const AUTO_LOCK_DURATION_MS = 60 * 60 * 1000;

export function setupAutoLock(cycleId, userId, rideId, hotspotId, onLocked) {
  const timer = setTimeout(async () => {
    await lockCycle(cycleId, userId, rideId, hotspotId);
    onLocked?.();
  }, AUTO_LOCK_DURATION_MS);

  return () => clearTimeout(timer);
}
