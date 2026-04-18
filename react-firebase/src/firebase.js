// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBtWzRvui6cdtFtGVQPACuNT6xVEY_mc5U",
  authDomain: "guestbook-c98b9.firebaseapp.com",
  projectId: "guestbook-c98b9",
  storageBucket: "guestbook-c98b9.firebasestorage.app",
  messagingSenderId: "831443577906",
  appId: "1:831443577906:web:607196c602f87e5536a02b",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const registerWithEmailAndPassword = async (email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    return user;
  } catch (err) {
    throw new Error("An error occured: ", err);
  }
};

export { registerWithEmailAndPassword };
