// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAdQC3LgIaHSAeVrSQrmSf5BVyyjXGhrV4",
  authDomain: "smartkitchenlog.firebaseapp.com",
  projectId: "smartkitchenlog",
  storageBucket: "smartkitchenlog.firebasestorage.app",
  messagingSenderId: "83538101941",
  appId: "1:83538101941:web:131246d62b7596d0cce0fc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

// Export them so other files can use
export { app, auth, db };
