import Constants from "expo-constants";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

function readKey(primary, fallback) {
  const fromEnv = process.env[primary];
  if (fromEnv) return fromEnv;

  const extras = Constants.expoConfig?.extra || {};
  return extras[fallback] || "";
}

const firebaseConfig = {
  apiKey: readKey("EXPO_PUBLIC_FIREBASE_API_KEY", "firebaseApiKey"),
  authDomain: readKey("EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN", "firebaseAuthDomain"),
  projectId: readKey("EXPO_PUBLIC_FIREBASE_PROJECT_ID", "firebaseProjectId"),
  storageBucket: readKey("EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET", "firebaseStorageBucket"),
  messagingSenderId: readKey("EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID", "firebaseMessagingSenderId"),
  appId: readKey("EXPO_PUBLIC_FIREBASE_APP_ID", "firebaseAppId"),
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
