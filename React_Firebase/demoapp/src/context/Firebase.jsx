import { createContext, useContext } from "react";
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import {getDatabase , set , ref} from "firebase/database"

const firebaseConfig = {
  apiKey: "AIzaSyAFzVdVTRUg1-p--Z-lCD5l1nvf0I_GM3U",
  authDomain: "demofirebase-4e600.firebaseapp.com",
  projectId: "demofirebase-4e600",
  storageBucket: "demofirebase-4e600.appspot.com",
  messagingSenderId: "534374967808",
  appId: "1:534374967808:web:06107df35ed9ff068006e5",
  dataBaseURL: "https://demofirebase-4e600-default-rtdb.firebaseio.com",
};

const FirebaseApp = initializeApp(firebaseConfig);

const FirebaseContext = createContext(null);
export const useFirebase = () => useContext(FirebaseContext);
const FirebaseAuth = getAuth(FirebaseApp);
const db = getDatabase(FirebaseApp)

export const FirebaseProvider = (props) => {
  const signupUserWithEmailAndPassword = (email ,password) =>{
    return createUserWithEmailAndPassword(FirebaseAuth , email ,password);
  }
  const putData =(key , data) =>{
    set(ref(db , key) , data )
  }
  return <FirebaseContext.Provider value={{signupUserWithEmailAndPassword , putData}}>{props.children}</FirebaseContext.Provider>;
};
