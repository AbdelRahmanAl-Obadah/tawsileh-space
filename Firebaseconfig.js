// ===================================================
// Firebase Configuration - Tawsileh.space
// ===================================================
// استبدل هذه القيم بقيم مشروعك من Firebase Console

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { getMessaging } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging.js";

const firebaseConfig = {
apiKey: "YOUR_APIKEY_HERE",
  authDomain: "tawsileh-916d5.firebaseapp.com",
  projectId: "tawsileh-916d5",
  storageBucket: "tawsileh-916d5.firebasestorage.app",
  messagingSenderId: "381850687592",
  appId: "1:381850687592:web:c3639f1f06c62a0af2c3dd",
  measurementId: "G-BWJ180T8ND"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

let messaging = null;
try {
  messaging = getMessaging(app);
} catch (e) {
  console.warn("FCM not supported in this browser");
}
export { messaging };

export default app;