import type { NextResponse } from 'next/server';

import Constant from '@constants/constant';

/**
 * Sets both session cookies as httpOnly so client-side JS (web) can
 * never read the raw tokens — the mobile client instead receives the
 * same tokens in the JSON body and sends them back as a Bearer header.
 */
export function setAuthCookies(response: NextResponse, tokens: { accessToken: string; refreshToken: string }): void {
  response.cookies.set(Constant.AUTH_COOKIE_NAMES.ACCESS_TOKEN, tokens.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: Constant.ACCESS_TOKEN_MAX_AGE_SECONDS,
  });
  response.cookies.set(Constant.AUTH_COOKIE_NAMES.REFRESH_TOKEN, tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: Constant.REFRESH_TOKEN_MAX_AGE_SECONDS,
  });
}

export function clearAuthCookies(response: NextResponse): void {
  response.cookies.delete(Constant.AUTH_COOKIE_NAMES.ACCESS_TOKEN);
  response.cookies.delete(Constant.AUTH_COOKIE_NAMES.REFRESH_TOKEN);
}
