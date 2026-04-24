# Cycle Pool Native

Production-oriented React Native (Expo) implementation of your cycle pooling architecture.

## Features
- Email/password auth with Firebase
- Firestore-backed hotspots and cycles
- Live map with hotspot markers
- Unlock and lock cycle commands
- Active ride timer and 15-second GPS cycle tracking
- Auto-lock after 1 hour
- Offline cycle detection using lastSeen timestamp
- Admin panel for adding hotspots and cycles
- ESP32 firmware for lock control through Firestore REST API

## Run Locally
1. Copy .env.example to .env
2. Add your Firebase and Google Maps values
3. Install packages:
   npm install
4. Start app:
   npm start

## Important Firebase Setup
- Enable Email/Password in Authentication
- Create Firestore database in production or test mode
- Deploy rules:
  firebase deploy --only firestore:rules

## Firestore Collections
- users
- hotspots
- cycles
- rides

## Notes
- Users can only unlock a cycle within 30 meters of selected hotspot.
- One active ride per user is enforced through users.activeCycleId.
- ESP32 should patch command to null after lock/unlock action.
