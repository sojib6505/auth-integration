// Import the functions you need from the SDKs you need
import { initializeApp} from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

//DANGER: Do not share your firebase config object in public repos
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDPasxlwBmRqVYkrwEyYagNm_r4Jh__RIs",
  authDomain: "react-integration-41b22.firebaseapp.com",
  projectId: "react-integration-41b22",
  storageBucket: "react-integration-41b22.firebasestorage.app",
  messagingSenderId: "335611584048",
  appId: "1:335611584048:web:6191386a606ac3329497f5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth()