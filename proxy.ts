import { NextRequest, NextResponse } from 'next/server';

export async function proxy(request: NextRequest) {
  console.log('[PROXY]', request.nextUrl.pathname);

  if (request.nextUrl.pathname.startsWith('/qita/riplay.html')) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
