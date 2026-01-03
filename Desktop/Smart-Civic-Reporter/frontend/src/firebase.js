import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBn2z75n8Clr1ZAGzZtpJT1-W9k7BEV6Uk",
    authDomain: "smart-civic-reporter-8cbb9.firebaseapp.com",
    projectId: "smart-civic-reporter-8cbb9",
    storageBucket: "smart-civic-reporter-8cbb9.firebasestorage.app",
    messagingSenderId: "715210476834",
    appId: "1:715210476834:web:afb0ee5c6a63367e91297b",
    measurementId: "G-QZYCMLFGFB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
