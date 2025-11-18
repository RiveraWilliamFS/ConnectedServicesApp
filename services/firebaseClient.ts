import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB1m0IPYS7LFjAnH6DCZKkukNrCNAKZnFk",
  authDomain: "connected-services-app-5e7ac.firebaseapp.com",
  projectId: "connected-services-app-5e7ac",
  storageBucket: "connected-services-app-5e7ac.firebasestorage.app",
  messagingSenderId: "803208694940",
  appId: "1:803208694940:web:02908632ec44a369967159"
};

let app: FirebaseApp | undefined;

export function getFirebaseApp() {
  if (!app) {
    if (!firebaseConfig.apiKey) {
      console.warn("Firebase config missing – app will run in offline/demo mode.");
    }
    app = initializeApp(firebaseConfig);
  }
  return app;
}

export const db = getFirestore(getFirebaseApp());
export const auth = getAuth(getFirebaseApp());
