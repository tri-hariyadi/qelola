import { NextRequest, NextResponse } from 'next/server';

import { AccessTokenPayload } from '@application/port/token-service';
import { RouteContext, runRequestContext } from '@infra/request-context/request-context';
import { getAuthUser } from '@presentation/http/auth-context';
import handleApiError from '@presentation/http/error-handler';

// type RouteContext<P> = { params: Promise<P> };
type AuthedHandler = (
  request: NextRequest,
  ctx: { user: AccessTokenPayload; params: Record<string, string> },
) => Promise<NextResponse>;
type PublicHandler = (request: NextRequest, ctx: { params: Record<string, string> }) => Promise<NextResponse>;

/**
 * Reusable auth middleware for API route handlers.
 *
 * withAuth wraps a handler so it:
 *  1. Verifies the JWT (cookie or bearer — see auth-context.ts)
 *  2. Loads the user payload and injects it into the handler's context
 *  3. Protects the route: any verification failure short-circuits with
 *     a 401 before the handler body ever runs
 *  4. Catches any error thrown deeper in the call stack (use case,
 *     repository) and converts it via the shared error handler, so
 *     individual routes never need their own try/catch boilerplate.
 */
export function withAuth(handler: AuthedHandler) {
  return async (request: NextRequest, routeCtx: RouteContext): Promise<NextResponse> => {
    return runRequestContext({ request, routeCtx }, async () => {
      try {
        const user = getAuthUser(request);
        const params = await routeCtx.params;
        return await handler(request, { user, params });
      } catch (error) {
        return handleApiError(error);
      }
    });
  };
}

/** Same error-catching behavior as withAuth, for public routes (register/login/refresh). */
export function withErrorHandling(handler: PublicHandler) {
  return async (request: NextRequest, routeCtx: RouteContext): Promise<NextResponse> => {
    return runRequestContext({ request, routeCtx }, async () => {
      try {
        const params = await routeCtx.params;
        return await handler(request, { params });
      } catch (error) {
        return handleApiError(error);
      }
    });
  };
}
