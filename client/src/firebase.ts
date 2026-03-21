import {initializeApp} from "firebase/app";
import {getAuth} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBlR4cgqvZE2CTRyc4slQB6ewlNTESHDlU",
  authDomain: "react-django-app-78fb8.firebaseapp.com",
  projectId: "react-django-app-78fb8",
  storageBucket: "react-django-app-78fb8.firebasestorage.app",
  messagingSenderId: "1015738413591",
  appId: "1:1015738413591:web:4e5afcbda1c251c7b7a252",
  measurementId: "G-Q6BPFX6VF6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);