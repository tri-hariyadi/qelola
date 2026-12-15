import AuthProvider, {
  CreateUserInput,
  ILoginUserInput,
  VerifiedIdentity,
} from '@application/port/auth-provider';
import { env } from '@constants/env';
import { FirebaseAppError, ValidationError } from '@domain/errors/app-error';
import { auth } from '@lib/firebase/admin';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';

class AuthProviderImpl implements AuthProvider {
  async createUser(input: CreateUserInput): Promise<VerifiedIdentity> {
    try {
      const record = await auth.createUser({
        email: input.email,
        password: input.password,
        displayName: input.displayName,
      });

      return { uid: record.uid, email: record.email ?? null, name: record.displayName ?? null };
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/email-already-exists') {
        throw new ValidationError({
          message: t('invalid_exist_account'),
          data: AppData.createBtSheetProcessFailed({
            title: t('failed_register_title'),
            description: t('invalid_exist_account'),
            button: { title: t('understand_btn_title'), action: 'dismiss' },
          }),
        });
      }
      throw err;
    }
  }

  async verifyIdToken(idToken: string): Promise<VerifiedIdentity> {
    try {
      const decoded = await auth.verifyIdToken(idToken);

      return {
        uid: decoded.uid,
        email: decoded.email ?? null,
        name: (decoded.name as string | undefined) ?? null,
      };
    } catch {
      throw new FirebaseAppError({
        message: t('firebase_invalid_token'),
        data: AppData.processFailedDismiss,
      });
    }
  }

  async deleteUser(uid: string): Promise<void> {
    await auth.deleteUser(uid);
  }

  async signInWithPassword(input: ILoginUserInput): Promise<VerifiedIdentity> {
    const response = await fetch(`${env.FIREBASE_AUTH_URL}${env.NEXT_PUBLIC_FIREBASE_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: input.email,
        password: input.password,
        returnSecureToken: true,
      }),
    });

    if (!response.ok) {
      throw new FirebaseAppError({
        message: t('invalid_account'),
        data: AppData.createBtSheetProcessFailed({
          description: t('invalid_account'),
        }),
      });
    }

    try {
      const data = await response.json();
      const decoded = await auth.verifyIdToken(data.idToken);

      return {
        uid: decoded.uid,
        email: decoded.email ?? null,
        name: (decoded.name as string | undefined) ?? null,
      };
    } catch {
      throw new FirebaseAppError({
        message: t('firebase_invalid_token'),
        data: AppData.processFailedDismiss,
      });
    }
  }
}

export default AuthProviderImpl;
