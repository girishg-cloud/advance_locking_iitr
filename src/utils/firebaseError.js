const KEY_RESTRICTION_HINT =
  "This Firebase API key is blocked for this client. In Google Cloud Console -> APIs & Services -> Credentials, open the key used by Firebase and remove Android app restrictions (or create a dedicated unrestricted key for Firebase Auth). In Firebase Console, use the Web app config apiKey for this app.";

export function formatFirebaseAuthError(error, fallbackMessage = "Request failed.") {
  const code = error?.code || "";
  const message = error?.message || "";

  if (
    code === "auth/app-not-authorized" ||
    message.includes("requests-from-this-android-client-application-<empty>-are-blocked")
  ) {
    return {
      title: "Firebase key is blocked",
      message: KEY_RESTRICTION_HINT,
    };
  }

  return {
    title: "Authentication error",
    message: message || fallbackMessage,
  };
}
