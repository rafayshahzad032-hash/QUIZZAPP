// src/firebase/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB3KulvCLbMACdlneg9SUwbC5FDYSP0cOw",
  authDomain: "stop-watch-1d495.firebaseapp.com",
  projectId: "stop-watch-1d495",
  storageBucket: "stop-watch-1d495.firebasestorage.app",
  messagingSenderId: "799176402333",
  appId: "1:799176402333:web:ec954af31b9c2a42fcbb74"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Authentication
export const auth = getAuth(app);