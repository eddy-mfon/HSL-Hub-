import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAiOb4C8VCqzMqvhRc5EQkElvEAsRbdqCM",
  authDomain: "hsl-hub-3b159.firebaseapp.com",
  projectId: "hsl-hub-3b159",
  storageBucket: "hsl-hub-3b159.firebasestorage.app",
  messagingSenderId: "839681949168",
  appId: "1:839681949168:web:dca857b72371afa8c9f135"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
