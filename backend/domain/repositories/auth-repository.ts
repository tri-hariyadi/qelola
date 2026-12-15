export interface StoredRefreshToken {
  id: string;
  uid: string;
  tokenHash: string;
  revoked: boolean;
  expiresAt: Date;
  createdAt: Date;
}

export interface AuthRepository {
  storeRefreshToken(token: StoredRefreshToken): Promise<void>;
  findRefreshToken(id: string): Promise<StoredRefreshToken | null>;
  revokeRefreshToken(id: string): Promise<void>;
  revokeAllForUser(uid: string): Promise<void>;
}
