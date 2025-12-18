import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, Timestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: 'pocket-budget-app.firebaseapp.com',
  projectId: 'pocket-budget-app',
  storageBucket: 'pocket-budget-app.appspot.com',
  messagingSenderId: '266449524666',
  appId: '1:266449524666:web:89e9d26160b7bac1732f83',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = firebaseConfig.appId;

export { app, auth, db, Timestamp, appId };
