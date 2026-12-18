import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDopS2g4NhEOP7ocSh7VYsCT4ZJBQ3kALI",
  authDomain: "portfolio-kamrillah.firebaseapp.com",
  projectId: "portfolio-kamrillah",
  storageBucket: "portfolio-kamrillah.firebasestorage.app",
  messagingSenderId: "119440780824",
  appId: "1:119440780824:web:63af862e1e96b429ea5d6d",
  measurementId: "G-S8TQPHNL1M"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);