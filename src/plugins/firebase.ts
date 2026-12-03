// src/plugins/firebase.ts

import { initializeApp } from "firebase/app";
import type { FirebaseApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import type { Analytics } from "firebase/analytics";
import { getAuth, GithubAuthProvider, signInWithPopup } from "firebase/auth";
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
const app: FirebaseApp = initializeApp(firebaseConfig);
const analytics: Analytics = getAnalytics(app);
const auth: Auth = getAuth(app);
// GitHub Provider.
const githubProvider = new GithubAuthProvider();

// Export services with alias to avoid conflicts.
export { app as firebaseApp, analytics as firebaseAnalytics, auth as firebaseAuth, githubProvider, signInWithPopup };
