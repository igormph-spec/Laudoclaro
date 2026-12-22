import { clerkMiddleware } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

export default clerkMiddleware(async (auth, req) => {
  // Visitante sem login vê a apresentação. Com ?cod= (QR do consultório),
  // segue para o app, que guarda o código antes de levar ao cadastro.
  if (req.nextUrl.pathname === '/' && !req.nextUrl.searchParams.has('cod')) {
    const { userId } = await auth()
    if (!userId) return NextResponse.rewrite(new URL('/inicio', req.url))
  }
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}
