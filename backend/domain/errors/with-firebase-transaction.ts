import { FirebaseAppError, ValidationError } from '@domain/errors/app-error';
import { firestore } from '@lib/firebase/admin';
import AppData from '@presentation/http/app-data';

async function withFirebaseTransaction(handler: (transaction: FirebaseFirestore.Transaction) => Promise<unknown>) {
  try {
    return await firestore.runTransaction(handler);
  } catch (error) {
    console.log('error', error);
    if (error instanceof ValidationError) {
      throw error;
    }

    throw new FirebaseAppError({
      message: 'Failed save document',
      data: AppData.processFailedRefresh,
    });
  }
}

export default withFirebaseTransaction;
