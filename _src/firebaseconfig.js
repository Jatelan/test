// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.3.0/firebase-auth.js";
import { 
  getFirestore, collection,
  getDocs, query, orderBy
} from "https://www.gstatic.com/firebasejs/10.3.0/firebase-firestore.js";
//import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB2tRPam5OTlMS1T1HgUvvykp14PQJSCIE",
  authDomain: "acercandonos.firebaseapp.com",
  databaseURL: "https://acercandonos.firebaseio.com",
  projectId: "acercandonos",
  storageBucket: "acercandonos.appspot.com",
  messagingSenderId: "359562819226",
  appId: "1:359562819226:web:3778cddc73e91cf8ae9123",
  measurementId: "G-YY7CRNE8XV"
};
// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
const db = getFirestore(app);

//const visitasRef = collection(db, "visitas");
//const q = query(visitasRef, orderBy("fecha", "desc"));
//export const getVisitas = () => getDocs(q);


