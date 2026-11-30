// src/firebase.js
import firebase from 'firebase/app';
import 'firebase/firestore';
import 'firebase/auth';
import 'firebase/storage';
import 'firebase/functions';

const firebaseConfig = {
  apiKey: "AIzaSyBtHRICvxtBbJvNouA1xF3_u2QozEaNmaM",
  authDomain: "taller2-8fad7.firebaseapp.com",
  projectId: "taller2-8fad7",
  storageBucket: "taller2-8fad7.firebasestorage.app",
  messagingSenderId: "465100878387",
  appId: "1:465100878387:web:04395fa1c6d5caa05fe946",
  measurementId: "G-300G3GC3RM"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const db = firebase.firestore();
export const auth = firebase.auth();
export const storage = firebase.storage();
export const functions = firebase.functions();
export default firebase;