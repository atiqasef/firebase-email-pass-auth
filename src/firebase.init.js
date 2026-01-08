// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD62_FSKWifAaikn-Q-dXSkQgTfbdUgXtE",
  authDomain: "explore-email-password-a-c436e.firebaseapp.com",
  projectId: "explore-email-password-a-c436e",
  storageBucket: "explore-email-password-a-c436e.firebasestorage.app",
  messagingSenderId: "1079416981388",
  appId: "1:1079416981388:web:fd8f2cae87044ae60c78a9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);