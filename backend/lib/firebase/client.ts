import { getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

import { env } from '@constants/env';

function initFirebaseClient() {
  if (getApps().length > 0) return getApps()[0];

  return initializeApp({
    apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: 'super-app-71435.firebasestorage.app',
    messagingSenderId: '237937635939',
    appId: '1:237937635939:web:f43e0ef98ae85e472b3e56',
    measurementId: 'G-ZF0QHGTERG',
  });
}

export const firebaseClientApp = initFirebaseClient();
export const firestoreClient = getFirestore(firebaseClientApp);
