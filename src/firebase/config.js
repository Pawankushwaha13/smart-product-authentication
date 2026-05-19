import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBdrlDsZOdxWW5-9-upjuQEDgbNkpfHCvk",
  authDomain: "authentiscan-7ac56.firebaseapp.com",
  projectId: "authentiscan-7ac56",
  storageBucket: "authentiscan-7ac56.firebasestorage.app",
  messagingSenderId: "192106091205",
  appId: "1:192106091205:web:3f0c29299b3fa2fea496ac",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;