// src/plugins/firebase.ts

import { initializeApp } from "firebase/app";
import type { FirebaseApp } from "firebase/app";
import { Firestore } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
/* import { getAnalytics } from "firebase/analytics";
import type { Analytics } from "firebase/analytics"; */
/* , signInWithPopup */
import { getAuth, GithubAuthProvider } from "firebase/auth";
import type { Auth } from "firebase/auth";


// Firebase configuration.
const firebaseConfig = {
  apiKey: "AIzaSyAn5kTKxsDMGUI1hQNStGKNLjD_D_DwzUg",
  authDomain: "quizz-12ec7.firebaseapp.com",
  projectId: "quizz-12ec7",
  storageBucket: "quizz-12ec7.firebasestorage.app",
  messagingSenderId: "247878875751",
  appId: "1:247878875751:web:c7ea8aa37d46509bc672c2",
  measurementId: "G-GMZ9ZNJ5FY"
};

// Init Firebase and assign explicits types.
const firebaseApp: FirebaseApp = initializeApp(firebaseConfig);
const firestore: Firestore = getFirestore(firebaseApp);
const firebaseAuth: Auth = getAuth(firebaseApp);
// GitHub Provider.
const githubProvider = new GithubAuthProvider(); 


export { firebaseApp, firebaseAuth, githubProvider, firestore}; 
