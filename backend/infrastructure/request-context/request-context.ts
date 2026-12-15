import { NextRequest } from 'next/server';
import { AsyncLocalStorage } from 'node:async_hooks';

import { TLanguageKey } from '@lib/i18n';

export type RouteContext = { params: Promise<Record<string, string>> };

type Storage = { request: NextRequest; routeCtx: RouteContext };

const requestContext = new AsyncLocalStorage<Storage>();

export const runRequestContext = <T>(context: Storage, callback: () => T): T => {
  return requestContext.run(context, callback);
};

export const getRequestContext = (): Storage => {
  const context = requestContext.getStore();

  if (!context) {
    throw new Error('Request context is not available');
  }

  return context;
};

export const getLanguageFromRequest = (): TLanguageKey => {
  const request = getRequestContext().request;
  const locale = request.headers.get('accept-language');

  if (locale === 'id' || locale === 'en') {
    return locale;
  }

  return 'id';
};
