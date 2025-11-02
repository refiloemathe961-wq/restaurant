import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyAPikLNg8f_6GH-aj-_hKi5QzcezDD_KyA",
  authDomain: "career-guidance-986ca.firebaseapp.com",
  projectId: "career-guidance-986ca",
  storageBucket: "career-guidance-986ca.firebasestorage.app",
  messagingSenderId: "966385902575",
  appId: "1:966385902575:web:274a5b1c7b4d66e7db8c1a",
  measurementId: "G-SHB87YF9JN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const firebaseCreateUser = (auth, email, password) =>
  createUserWithEmailAndPassword(auth, email, password);
export const firebaseSignIn = (auth, email, password) =>
  signInWithEmailAndPassword(auth, email, password);
export const firebaseSignOut = (auth) => signOut(auth);
