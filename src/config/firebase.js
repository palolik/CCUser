// Firebase web config for project "cc-ecosystem" (shared across Cloud
// Company's apps/sites). These values are public (they identify the
// project, they don't grant access). Keep them in sync with
// public/firebase-messaging-sw.js.
export const firebaseConfig = {
  apiKey: "AIzaSyBu8wzueRcDo4pOtspxuYBZl2RwIvOcw-Y",
  authDomain: "cc-ecosystem.firebaseapp.com",
  projectId: "cc-ecosystem",
  storageBucket: "cc-ecosystem.firebasestorage.app",
  messagingSenderId: "12106742267",
  appId: "1:12106742267:web:7f8b5ec35f175e6bda335e",
};

// Web Push certificate key pair (public key) from Firebase console >
// Project settings > Cloud Messaging > Web Push certificates.
// Without it the browser can't get an FCM token and push stays off.
export const FIREBASE_VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY || "";
