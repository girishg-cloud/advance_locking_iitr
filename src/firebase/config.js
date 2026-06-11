import Constants from "expo-constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, getReactNativePersistence, initializeAuth } from "@firebase/auth";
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

function assertFirebaseConfig(config) {
  const required = ["apiKey", "authDomain", "projectId", "appId"];
  const missing = required.filter((key) => !config[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing Firebase config keys: ${missing.join(", ")}. Use your Firebase Web app config (not android google-services key) in EXPO_PUBLIC_* vars or app.json extra.`
    );
  }
}

assertFirebaseConfig(firebaseConfig);

const mapsApiKey = readKey("EXPO_PUBLIC_GOOGLE_MAPS_API_KEY", "googleMapsApiKey");
if (mapsApiKey && firebaseConfig.apiKey && mapsApiKey === firebaseConfig.apiKey) {
  console.warn(
    "Firebase API key and Google Maps API key are identical. If this key is restricted to Android apps or Maps APIs, Firebase Auth requests can fail with 'android-client-application-<empty>-are-blocked'. Use a dedicated Firebase Web API key."
  );
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
// In React Native, initialize Auth with AsyncStorage persistence.
export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // If already initialized (e.g., hot reload), reuse existing instance.
    return getAuth(app);
  }
})();
export const db = getFirestore(app);
