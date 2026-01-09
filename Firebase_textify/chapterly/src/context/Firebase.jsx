import { createContext, useContext , useState , useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getAuth ,createUserWithEmailAndPassword , signInWithEmailAndPassword ,GoogleAuthProvider , signInWithPopup , onAuthStateChanged} from "firebase/auth";
import {getFirestore , collection , addDoc} from "firebase/firestore";
import {getStorage , ref , uploadBytes} from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyBfBBKVOfwgn0IyKs6rH2maZEZo7C_QQJQ",
  authDomain: "chapterlyii.firebaseapp.com",
  projectId: "chapterlyii",
  storageBucket: "chapterlyii.appspot.com",
  messagingSenderId: "416250465662",
  appId: "1:416250465662:web:cb4d4f0e4f4057d62bf72f"
};

const  FirebaseApp = initializeApp(firebaseConfig);
const FirebaseContext = createContext(null);
const Firebaseauth = getAuth(FirebaseApp);
const googleProvider = new GoogleAuthProvider(FirebaseApp);
const firestore = getFirestore(FirebaseApp);
const storage = getStorage(FirebaseApp);

export const useFirebase = () => useContext(FirebaseContext);

export const FirebaseProvider = (props) => {

  const [User , setUser] = useState(null)
  useEffect(() =>{
    onAuthStateChanged(Firebaseauth , (user) =>{
      if(user) setUser(user);
      else setUser(null);
    })
  },[])

  const signupUserWithEmailAndPassword = async (email , password) =>{
     return await createUserWithEmailAndPassword(Firebaseauth , email , password).then(
      value => alert("You have been Registered...")
    )
  }

  const signinUserWithEmailAndPass =async (email ,password) =>{
    return await signInWithEmailAndPassword(Firebaseauth , email , password).then(value => alert("User Logged In")).catch(err => alert(err))
  }

  const singinWithGoogle = () =>{
    return signInWithPopup(Firebaseauth , googleProvider )
  }

  const handleCreateNewListing = async (name, isbn , price , coverpic) =>{
    const imageRef = ref(storage , `uploads/images/${Date.now()}-${coverpic.name}`) //path to the uploaded image
    const uploadResult = await uploadBytes( imageRef , coverpic);
    return await addDoc(collection(firestore , "Books") , {
      name,
      isbn,
      price,
      imageURL : uploadResult.ref.fullPath,
      userID: User.uid,
      userEmail: User.email,
      displayName : User.displayName,
      photoURL : User.photoURL,



    })
  }

  const isLoggedIn = User ? true : false;

  return <FirebaseContext.Provider value = {{signupUserWithEmailAndPassword,signinUserWithEmailAndPass,singinWithGoogle, isLoggedIn, handleCreateNewListing}}>{props.children}</FirebaseContext.Provider>;
};
