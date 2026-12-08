import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
 apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAcT0cHmRxA3AKG0Vp23bPJ3thkYfhQy94',
 authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'milk-home-delivery-6b075.firebaseapp.com',
 projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'milk-home-delivery-6b075',
 storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'milk-home-delivery-6b075.firebasestorage.app',
 messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '915021633486',
 appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:915021633486:web:e11c3fae418b98c9433d9f',
 measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-QWJJ0XB4JW'
};
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);