import { Timestamp } from 'firebase-admin/firestore';

import Constant from '@constants/constant';
import { firestore } from '@lib/firebase/admin';
import RevenueCycle from '@qelolafin/domain/entities/revenue-cycle.entity';
import RevenueCycleRepository from '@qelolafin/domain/repositories/revenue-cycle-repository';

interface RevenueCycleDoc {
  type: 'monthly' | 'weekly' | 'custom';
  date: Timestamp;
  userId: string;
  startDate?: Timestamp;
  endDate?: Timestamp;
}

class RevenueCycleRepositoryImpl implements RevenueCycleRepository {
  private readonly revenueRef = firestore
    .collection(Constant.MINI_APPS_COLLECTION)
    .doc(Constant.MINI_APSS_DOC.QELOLAFIN.DOC)
    .collection(Constant.MINI_APSS_DOC.QELOLAFIN.COLLECTION.REVENUE_CYCLE);

  async find(ownerId: string): Promise<RevenueCycle | null> {
    const snapshot = await this.revenueRef.where('userId', '==', ownerId).limit(1).get();
    if (snapshot.empty) {
      return null;
    }

    const doc = snapshot.docs[0];
    const data = doc.data() as RevenueCycleDoc;

    return RevenueCycle.create({
      id: doc.id,
      type: data.type,
      date: data.date.toDate().toISOString(),
      userId: data.userId,
      startDate: data.startDate?.toDate().toISOString(),
      endDate: data.endDate?.toDate().toISOString(),
    });
  }

  async save(revenueCycle: RevenueCycle): Promise<void> {
    const revenue = revenueCycle.toSnapshot();
    await this.revenueRef.add(revenue);
  }

  async update(revenueId: string, revenueCycle: Partial<RevenueCycle>): Promise<void> {
    await this.revenueRef.doc(revenueId).update({
      type: revenueCycle.type,
      date: revenueCycle.date,
      startDate: revenueCycle.startDate,
      endDate: revenueCycle.endDate,
    });
  }
}

export default RevenueCycleRepositoryImpl;
