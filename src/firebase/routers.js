import { onSnapshot, collection } from "firebase/firestore";
import { db } from "./config";

export function subscribeRouters(handler) {
  return onSnapshot(collection(db, "routers"), (snapshot) => {
    const data = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    handler(data);
  });
}

export function updateRouterLocation(routerId, location) {
  // Assuming we have a way to update, but for now, perhaps from ESP32
}
