import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { serverTimestamp } from 'firebase/firestore';
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAkALtCYDCPKGy7iFbNNPd04BAPZ7-cUek",
  authDomain: "vue-blog-system-d3a3e.firebaseapp.com",
  projectId: "vue-blog-system-d3a3e",
  storageBucket: "vue-blog-system-d3a3e.firebasestorage.app",
  messagingSenderId: "218557431106",
  appId: "1:218557431106:web:365ddbb0924dc72cd85cdb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Time
let timestamp = serverTimestamp;

// Auth 
let auth = getAuth(app);

export { db,timestamp,auth };