import { Timestamp } from 'firebase-admin/firestore';

import Constant from '@constants/constant';
import User from '@domain/entities/user.entity';
import { UserRepository } from '@domain/repositories/user-repository';
import { firestore } from '@lib/firebase/admin';
import Utility from '@lib/utility';

interface UserDoc {
  email: string;
  fullName: string;
  createdAt: Timestamp | Date | string;
}

class UserRepositoryImpl implements UserRepository {
  async findByUid(uid: string): Promise<User | null> {
    const doc = await firestore.collection(Constant.FIREBASE_COLLECTIONS.USERS).doc(uid).get();
    if (!doc.exists) return null;

    const data = doc.data() as UserDoc;

    return User.create({
      uid,
      email: data.email,
      fullName: data.fullName,
      createdAt: Utility.toDate(data.createdAt),
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const snapshot = await firestore
      .collection(Constant.FIREBASE_COLLECTIONS.USERS)
      .where('email', '==', email)
      .limit(1)
      .get();
    if (snapshot.empty) return null;

    const doc = snapshot.docs[0];
    const data = doc.data() as UserDoc;

    return User.create({
      uid: doc.id,
      email: data.email,
      fullName: data.fullName,
      createdAt: Utility.toDate(data.createdAt),
    });
  }

  async save(user: User): Promise<void> {
    const s = user.toSnapshot();

    await firestore.collection(Constant.FIREBASE_COLLECTIONS.USERS).doc(s.uid).set({
      email: s.email,
      fullName: s.fullName,
      createdAt: s.createdAt,
    });
  }
}

export default UserRepositoryImpl;
