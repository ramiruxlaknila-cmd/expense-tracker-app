import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyAceWesQV0oOBY-MyFZCLIuYW8I_GKX3Sc",
    authDomain: "expense-tracker-440c7.firebaseapp.com",
  projectId: "expense-tracker-440c7",
  storageBucket: "expense-tracker-440c7.firebasestorage.app",
  messagingSenderId: "293488362451",
  appId: "1:293488362451:web:026f7ab0d994a14d3d6526",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// ✅ SIMPLE AUTH (NO persistence layer)
export const auth = getAuth(app);

export const firestore = getFirestore(app);
