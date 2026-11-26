import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBxoWVE2TSSFNyzAfUxnSqms1Y4oV76zfo",
  authDomain: "chamavault-26cd9.firebaseapp.com",
  projectId: "chamavault-26cd9",
  storageBucket: "chamavault-26cd9.firebasestorage.app",
  messagingSenderId: "156732857590",
  appId: "1:156732857590:web:aa4a2b4278d1752d9b60d7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
