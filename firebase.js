import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMNRmbi26Qdeb13B4n5TArua2-b7IEiE4",
  authDomain: "friendsphere-4a375.firebaseapp.com",
  projectId: "friendsphere-4a375",
  storageBucket: "friendsphere-4a375.firebasestorage.app",
  messagingSenderId: "736972980064",
  appId: "1:736972980064:web:6a738804d9f9c711d2a805",
  measurementId: "G-1RKT9QBGZ0"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
