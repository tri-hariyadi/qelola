import type { Timestamp } from 'firebase-admin/firestore';

import Constant from '@constants/constant';
import { AuthRepository, StoredRefreshToken } from '@domain/repositories/auth-repository';
import { firestore } from '@lib/firebase/admin';
import Utility from '@lib/utility';

interface RefreshTokenDoc {
  uid: string;
  tokenHash: string;
  revoked: boolean;
  expiresAt: Timestamp | Date | string;
  createdAt: Timestamp | Date | string;
}

class AuthRepositoryImpl implements AuthRepository {
  async storeRefreshToken(token: StoredRefreshToken): Promise<void> {
    await firestore.collection(Constant.FIREBASE_COLLECTIONS.REFRESH_TOKENS).doc(token.id).set({
      uid: token.uid,
      tokenHash: token.tokenHash,
      revoked: token.revoked,
      expiresAt: token.expiresAt,
      createdAt: token.createdAt,
    });
  }

  async findRefreshToken(id: string): Promise<StoredRefreshToken | null> {
    const doc = await firestore.collection(Constant.FIREBASE_COLLECTIONS.REFRESH_TOKENS).doc(id).get();
    if (!doc.exists) return null;

    const data = doc.data() as RefreshTokenDoc;

    return {
      id,
      uid: data.uid,
      tokenHash: data.tokenHash,
      revoked: data.revoked,
      expiresAt: Utility.toDate(data.expiresAt),
      createdAt: Utility.toDate(data.createdAt),
    };
  }

  async revokeRefreshToken(id: string): Promise<void> {
    await firestore.collection(Constant.FIREBASE_COLLECTIONS.REFRESH_TOKENS).doc(id).delete();
  }

  async revokeAllForUser(uid: string): Promise<void> {
    const snapshot = await firestore
      .collection(Constant.FIREBASE_COLLECTIONS.REFRESH_TOKENS)
      .where('uid', '==', uid)
      .get();

    const batch = firestore.batch();
    snapshot.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();
  }
}

export default AuthRepositoryImpl;
