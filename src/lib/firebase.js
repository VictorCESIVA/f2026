// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBjJOLkdjN0o2b-WC-mhFGUS9Mcp-XX9Y",
  authDomain: "f2026-13605811-41b08.firebaseapp.com",
  projectId: "f2026-13605811-41b08",
  storageBucket: "f2026-13605811-41b08.firebasestorage.app",
  messagingSenderId: "10127127836",
  appId: "1:10127127836:web:26d73ca938bd0eb230b6d9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
