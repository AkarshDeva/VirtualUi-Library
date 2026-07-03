
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAhrwilePpx9S6eqbNW-xA7uVXUaoijmBM",
  authDomain: "virtualui-b2d5c.firebaseapp.com",
  projectId: "virtualui-b2d5c",
  storageBucket: "virtualui-b2d5c.firebasestorage.app",
  messagingSenderId: "221891328412",
  appId: "1:221891328412:web:604b7375fbf0bc60627059",
  measurementId: "G-ZK3TEXQY26"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}
