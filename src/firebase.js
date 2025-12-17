import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBWi421zA0nFMZIa6OQhecgJoVRbgeONPQ",
  authDomain: "foodproject-497b9.firebaseapp.com",
  databaseURL: "https://foodproject-497b9-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "foodproject-497b9",
  storageBucket: "foodproject-497b9.firebasestorage.app",
  messagingSenderId: "211418894956",
  appId: "1:211418894956:web:02d24579bf7abe66847e49"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getDatabase(app);

export default app;