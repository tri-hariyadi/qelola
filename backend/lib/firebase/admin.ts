import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

import { env } from '@constants/env';

function initFirebaseAdmin() {
  if (getApps().length > 0) return getApps()[0];

  return initializeApp({
    credential: cert({
      projectId: env.FIREBASE_PROJECT_ID,
      clientEmail: env.FIREBASE_CLIENT_EMAIL,
      // Env vars can't hold real newlines — they arrive as literal "\n".
      privateKey: env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    }),
  });
}

export const firebaseAdminApp = initFirebaseAdmin();
export const auth = getAuth(firebaseAdminApp);
export const firestore = getFirestore(firebaseAdminApp);

export { Filter, FieldPath } from 'firebase-admin/firestore';
