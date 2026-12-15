export interface VerifiedIdentity {
  uid: string;
  email: string | null;
  name: string | null;
}

export interface CreateUserInput {
  email: string;
  password: string;
  displayName?: string;
}

export type ILoginUserInput = Omit<CreateUserInput, 'displayName'>;

interface AuthProvider {
  createUser(input: CreateUserInput): Promise<VerifiedIdentity>;
  signInWithPassword(input: ILoginUserInput): Promise<VerifiedIdentity>;
  verifyIdToken(idToken: string): Promise<VerifiedIdentity>;
  deleteUser(uid: string): Promise<void>;
}

export default AuthProvider;
