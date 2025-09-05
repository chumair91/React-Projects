// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCRkAJAAqADzBJ2cbH59GBp29XDLg-AnYI",
  authDomain: "fir-contact-ebcde.firebaseapp.com",
  projectId: "fir-contact-ebcde",
  storageBucket: "fir-contact-ebcde.firebasestorage.app",
  messagingSenderId: "769809703294",
  appId: "1:769809703294:web:a36382d16df7147255532f"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
 export const db=getFirestore(app);