import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { initializeAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDlZXAgDsHJu2Ry7ExgKUjs7ZPbB2-03Gk",
  authDomain: "proctorx-7bf33.firebaseapp.com",
  projectId: "proctorx-7bf33",
  storageBucket: "proctorx-7bf33.appspot.com",
  messagingSenderId: "1074207925386",
  appId: "1:1074207925386:web:8dc08194c14c7418ad3973",
};

export const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
// @ts-ignore
import * as authModule from "firebase/auth";
const getReactNativePersistence = (authModule as any).getReactNativePersistence;

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
