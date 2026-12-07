import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:"AIzaSyBmsmjh9Lzgmug0trSG_e8pLpNCCAbV258",
  authDomain: "prestamoslaboratorio-c102b.firebaseapp.com",
  projectId: "prestamoslaboratorio-c102b",
  storageBucket: "prestamoslaboratorio-c102b.firebasestorage.app",
  messagingSenderId: "459921864555",
  appId: "1:459921864555:web:963a65d19f68992af7e2e"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);