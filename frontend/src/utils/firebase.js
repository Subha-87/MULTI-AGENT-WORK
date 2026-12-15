// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import {getAuth,GoogleAuthProvider} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "mern-stack-multi-ai.firebaseapp.com",
  projectId: "mern-stack-multi-ai",
  storageBucket: "mern-stack-multi-ai.firebasestorage.app",
  messagingSenderId: "748947553219",
  appId: "1:748947553219:web:4e310e551b461692075b76"
};

// Initialize Firebase
const app = getApps().length > 0
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app) // final import

export const googleProvider=new GoogleAuthProvider()