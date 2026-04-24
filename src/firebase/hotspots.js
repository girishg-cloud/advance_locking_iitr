import { addDoc, collection, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db } from "./config";

export function subscribeHotspots(handler) {
  return onSnapshot(collection(db, "hotspots"), (snapshot) => {
    const data = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    handler(data);
  });
}

export function createHotspot({ name, latitude, longitude }) {
  return addDoc(collection(db, "hotspots"), {
    name,
    latitude: Number(latitude),
    longitude: Number(longitude),
    createdAt: serverTimestamp(),
  });
}
