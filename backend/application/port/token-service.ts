export interface AccessTokenPayload {
  uid: string;
  email: string;
}

export interface RefreshTokenPayload {
  uid: string;
  tokenId: string;
}

export interface TokenService {
  signAccessToken(payload: AccessTokenPayload): string;
  signRefreshToken(payload: RefreshTokenPayload): string;
  verifyAccessToken(token: string): AccessTokenPayload;
  verifyRefreshToken(token: string): RefreshTokenPayload;
  hashToken(token: string): string;
}
