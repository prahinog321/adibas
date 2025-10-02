// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOf8wmkcdTfXk6tG3WldUNCkCa30JyUks",
  authDomain: "adibas-e163c.firebaseapp.com",
  projectId: "adibas-e163c",
  storageBucket: "adibas-e163c.firebasestorage.app",
  messagingSenderId: "277892512713",
  appId: "1:277892512713:web:ce63a91c050b739fdac618"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)