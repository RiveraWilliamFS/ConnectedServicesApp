# Connected Services App

Expo + TypeScript demo app for Module 3 assignment.

Features:

- Current location + OpenWeatherMap weather
- Map screen (interactive on native, coordinate fallback on web)
- Camera + gallery photo picker
- QR code scanning (native)
- Firebase Auth + Firestore-backed photo journal (enhanced feature A)
- Basic Firebase Cloud Function example

## Getting started

1. Install dependencies

```bash
npm install
npx expo install expo-router expo-location expo-camera expo-media-library expo-sharing expo-barcode-scanner react-native-maps react-native-web @tanstack/react-query axios firebase nativewind react-native-safe-area-context
```

2. Configure NativeWind

Add this to `tailwind.config.js` if you generate one:

```js
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
};
```

3. Environment variables

Create a file called `.env` in the project root with your own keys:

```bash
EXPO_PUBLIC_OPEN_WEATHER_KEY=YOUR_OPEN_WEATHER_API_KEY
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
EXPO_PUBLIC_FIREBASE_APP_ID=...
```

4. Run the app

```bash
npx expo start
```

Open on web, iOS and/or Android. Use the bottom left logs panel for any errors.
