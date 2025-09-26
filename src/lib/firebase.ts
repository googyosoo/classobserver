
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "studio-1001999628-54fe3",
  appId: "1:133824781513:web:ee5d5ba60e38e796c58118",
  apiKey: "AIzaSyBliKpVt29dqbp35XEfSkuBKfogMjepzrE",
  authDomain: "studio-1001999628-54fe3.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "133824781513"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
