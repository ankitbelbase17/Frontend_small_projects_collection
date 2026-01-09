import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAFzVdVTRUg1-p--Z-lCD5l1nvf0I_GM3U",
  authDomain: "demofirebase-4e600.firebaseapp.com",
  projectId: "demofirebase-4e600",
  storageBucket: "demofirebase-4e600.appspot.com",
  messagingSenderId: "534374967808",
  appId: "1:534374967808:web:06107df35ed9ff068006e5",
  dataBaseURL:"https://demofirebase-4e600-default-rtdb.firebaseio.com",
};

export const app = initializeApp(firebaseConfig);