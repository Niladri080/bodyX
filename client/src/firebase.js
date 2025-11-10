import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "AIzaSyCOzgRHQHI-GEGMS_Mh39Te7vM-GQPsFVs",
  authDomain: "bodyx-50f71.firebaseapp.com",
  projectId: "bodyx-50f71",
  storageBucket: "bodyx-50f71.firebasestorage.app",
  messagingSenderId: "310895960652",
  appId: "1:310895960652:web:a2b3dbcf9df8e52fd7cae9",
  measurementId: "G-7RD80YZR44"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);