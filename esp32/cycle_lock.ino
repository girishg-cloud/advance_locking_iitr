#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

const String PROJECT_ID = "your-firebase-project-id";
const String CYCLE_ID = "your-cycle-document-id";
const String API_KEY = "your-firebase-web-api-key";

const String FIRESTORE_BASE = "https://firestore.googleapis.com/v1/projects/" + PROJECT_ID + "/databases/(default)/documents/cycles/" + CYCLE_ID;
const int SOLENOID_PIN = 26;

void setup() {
  Serial.begin(115200);
  pinMode(SOLENOID_PIN, OUTPUT);
  digitalWrite(SOLENOID_PIN, LOW);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("Connected");
}

String getFirestoreDocument() {
  HTTPClient http;
  String url = FIRESTORE_BASE + "?key=" + API_KEY;
  http.begin(url);
  int httpCode = http.GET();
  String payload = "";
  if (httpCode == 200) {
    payload = http.getString();
  }
  http.end();
  return payload;
}

void patchFirestore(bool isLocked) {
  HTTPClient http;
  String url = FIRESTORE_BASE + "?updateMask.fieldPaths=command&updateMask.fieldPaths=isLocked&updateMask.fieldPaths=lastSeen&key=" + API_KEY;

  String body = "{\"fields\": {";
  body += "\"command\": {\"nullValue\": null},";
  body += "\"isLocked\": {\"booleanValue\": " + String(isLocked ? "true" : "false") + "},";
  body += "\"lastSeen\": {\"timestampValue\": \"2026-01-01T00:00:00Z\"}";
  body += "}}";

  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  http.PATCH(body);
  http.end();
}

void updateHeartbeat() {
  HTTPClient http;
  String url = FIRESTORE_BASE + "?updateMask.fieldPaths=lastSeen&key=" + API_KEY;
  String body = "{\"fields\": {\"lastSeen\": {\"timestampValue\": \"2026-01-01T00:00:00Z\"}}}";

  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  http.PATCH(body);
  http.end();
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) {
    WiFi.reconnect();
    delay(5000);
    return;
  }

  String payload = getFirestoreDocument();
  if (payload.length() > 0) {
    DynamicJsonDocument doc(2048);
    deserializeJson(doc, payload);

    String command = "";
    if (doc["fields"]["command"]["stringValue"]) {
      command = doc["fields"]["command"]["stringValue"].as<String>();
    }

    if (command == "unlock") {
      digitalWrite(SOLENOID_PIN, HIGH);
      delay(400);
      patchFirestore(false);
    } else if (command == "lock") {
      digitalWrite(SOLENOID_PIN, LOW);
      delay(400);
      patchFirestore(true);
    } else {
      updateHeartbeat();
    }
  }

  delay(5000);
}
