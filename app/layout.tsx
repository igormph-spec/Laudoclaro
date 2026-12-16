import type { Metadata, Viewport } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import Script from 'next/script'
import PWASetup from './components/PWASetup'
import './globals.css'

export const metadata: Metadata = {
  title: 'LaudoClaro',
  description: 'Entenda qualquer laudo médico em linguagem simples',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LaudoClaro',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#4a7abf',
  width: 'device-width',
  initialScale: 1,
}

const clerkAppearance = {
  variables: {
    colorPrimary: '#4a7abf',
    colorBackground: '#ffffff',
    colorText: '#2c3e6b',
    colorTextSecondary: '#6b7a99',
    colorInputBackground: '#ffffff',
    colorInputText: '#2c3e6b',
    borderRadius: '12px',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
}

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider appearance={clerkAppearance}>
      <html lang="pt-BR">
        <body>
          {META_PIXEL_ID && (
            <>
              <Script id="meta-pixel" strategy="afterInteractive">
                {`
                  !function(f,b,e,v,n,t,s)
                  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                  n.queue=[];t=b.createElement(e);t.async=!0;
                  t.src=v;s=b.getElementsByTagName(e)[0];
                  s.parentNode.insertBefore(t,s)}(window, document,'script',
                  'https://connect.facebook.net/en_US/fbevents.js');
                  fbq('init', '${META_PIXEL_ID}');
                  fbq('track', 'PageView');
                `}
              </Script>
              <noscript>
                <img
                  height="1"
                  width="1"
                  style={{ display: 'none' }}
                  src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
                  alt=""
                />
              </noscript>
            </>
          )}
          {children}
          <PWASetup />
        </body>
      </html>
    </ClerkProvider>
  )
}
