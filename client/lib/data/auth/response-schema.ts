import { z } from 'zod';

export const authResponseSchema = z.looseObject({
  user: z.object({
    uid: z.string(),
    email: z.string(),
    createdAt: z.string(),
  }),
  accessToken: z.string(),
  refreshToken: z.string(),
});

export const refreshTokenResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

export type TAuthResponse = z.infer<typeof authResponseSchema>;
export type TRefreshTokenResponse = z.infer<typeof refreshTokenResponseSchema>;
