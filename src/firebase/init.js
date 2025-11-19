// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore"
import {getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDp9wx2wDwFKioogTW5JettCfdL_Dfhucg",
  authDomain: "fir-practice-4cb29.firebaseapp.com",
  projectId: "fir-practice-4cb29",
  storageBucket: "fir-practice-4cb29.firebasestorage.app",
  messagingSenderId: "866840140848",
  appId: "1:866840140848:web:e76d8c8408ecad23e3e1f5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();