// Persistence code here

import { initializeApp } from "firebase/app";
import {firebaseConfig} from "/src/firebaseConfig.js"
import {getFirestore, doc, setDoc, getDoc} from "firebase/firestore";

const app = initializeApp(firebaseConfig);
const db= getFirestore(app);

const COLLECTION="questFit"; 