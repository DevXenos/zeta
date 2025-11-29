import { initializeApp } from "firebase/app";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { onDev } from "@/utils/onDev";

const firebaseConfig = {
	apiKey: "AIzaSyAHhQPDjy2M3cPq6Md_hcNathXfCJLkyjs",
	authDomain: "zeta-3779a.firebaseapp.com",
	projectId: "zeta-3779a",
	storageBucket: "zeta-3779a.firebasestorage.app",
	messagingSenderId: "386742338596",
	appId: "1:386742338596:web:65974d42923b7ce34c84b1"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const firestore = getFirestore(app);
export const auth = getAuth(app);

onDev(() => { 
	console.log("Firebase initialized in development mode");
	connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true });
	connectFirestoreEmulator(firestore, 'localhost', 8080);
});