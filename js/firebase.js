// js/firebase.js – Firebase v9 compat configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJg2XU0jZEVhlxpWD-zi6SSHEUWCgFJrs",
  authDomain: "vagolio.firebaseapp.com",
  projectId: "vagolio",
  storageBucket: "vagolio.firebasestorage.app",
  messagingSenderId: "911746967816",
  appId: "1:911746967816:web:2d1ee2bfb333665c5764bd",
};

// Initialize Firebase (compat)
firebase.initializeApp(firebaseConfig);

// Global shortcuts
const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

// Enable Firestore offline persistence (optional)
db.enablePersistence({ synchronizeTabs: true }).catch((err) => {
  if (err.code === "failed-precondition") {
    console.warn("Persistence failed – multiple tabs open");
  } else if (err.code === "unimplemented") {
    console.warn("Persistence not available");
  }
});
