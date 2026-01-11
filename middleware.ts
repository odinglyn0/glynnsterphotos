import type { NextRequest } from 'next/server';
import { DataDomeMiddleware } from '@datadome/module-nextjs';

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)'],
};

const ddProxy = new DataDomeMiddleware(process.env.DATADOME_SERVER_SIDE_KEY || '');

export async function middleware(req: NextRequest) {
  return ddProxy.handleRequest(req);
}