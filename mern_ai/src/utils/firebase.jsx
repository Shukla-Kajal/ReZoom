
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCr37VPsuPOo5TTgrWi26HUqwkuUBndfzo",
  authDomain: "airesume-27c7a.firebaseapp.com",
  projectId: "iresume-27c7a",
  storageBucket: "airesume-27c7a.firebasestorage.app",
  messagingSenderId: "14136029364",
  appId: "1:14136029364:web:111a6d67d91a483c9167e1",
  measurementId: "G-S7CC3F1BV0"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };