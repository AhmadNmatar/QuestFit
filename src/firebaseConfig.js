import { Platform } from 'react-native';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const firebaseConfig = {
  apiKey: "AIzaSyAqO8NOZ3I1k4hJjYOiehlQ0vcawIvMc1M",
  authDomain: "questfit-13fcb.firebaseapp.com",
  projectId: "questfit-13fcb",
  storageBucket: "questfit-13fcb.firebasestorage.app",
  messagingSenderId: "600156736484",
  appId: "1:600156736484:web:bb725f59359a12bfd155f1"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth =
  Platform.OS === 'web'
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
console.log(auth.currentUser)
export const db = getFirestore(app);