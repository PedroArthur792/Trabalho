import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyB2TWu7HR5M95wlQddstS2mn4qWtWJegdI",
  authDomain: "recuperacao-4028a.firebaseapp.com",
  projectId: "recuperacao-4028a",
  storageBucket: "recuperacao-4028a.firebasestorage.app",
  messagingSenderId: "872125029881",
  appId: "1:872125029881:web:008be7a2cfde8063653128",
  measurementId: "G-FS58X2VWHV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, app };