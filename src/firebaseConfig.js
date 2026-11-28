  //
import { initializeApp } from "firebase/app";


const firebaseConfig = {
  apiKey: "AIzaSyCljil8XlLEWyBVvIVLnEpdxffGaoMWoAA",
  authDomain: "todos-project-f9c7b.firebaseapp.com",
  databaseURL: "https://todos-project-f9c7b-default-rtdb.firebaseio.com",
  projectId: "todos-project-f9c7b",
  storageBucket: "todos-project-f9c7b.firebasestorage.app",
  messagingSenderId: "441783196881",
  appId: "1:441783196881:web:4fad04063cf11e14f839f0"
};


const app = initializeApp(firebaseConfig);
export default firebaseConfig