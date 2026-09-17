import { ReactNode } from 'react';

import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { Metadata, Viewport } from 'next';
import { Raleway } from 'next/font/google';

import Header from '@/lib/components/Layout/Header';
import { isMaintenanceMode } from '@/lib/utils/isMaintenanceMode';

import { createClient } from '../../prismic/prismicio';

const RalewayFont = Raleway({
   display: 'swap',
   subsets: ['latin'],
   variable: '--font-Raleway',
   weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
   manifest: '/manifest.json',
   icons: {
      apple: '/apple-touch-icon.png',
      icon: [
         { url: '/favicon.ico' },
         { sizes: '32x32', type: 'image/png', url: '/favicon-32x32.png' },
         { sizes: '16x16', type: 'image/png', url: '/favicon-16x16.png' },
      ],
   },
};

export const viewport: Viewport = {
   initialScale: 1,
   width: 'device-width',
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
   const layoutData = isMaintenanceMode ? null : await createClient().getSingle('layout');

   return (
      <html className="h-full" lang={isMaintenanceMode ? 'en' : 'ru'}>
         <body className={`${RalewayFont.variable} h-full overflow-x-hidden antialiased`}>
            {layoutData && <Header links={layoutData.data.button_link} />}
            {children}
            {!isMaintenanceMode && <Analytics />}
         </body>
      </html>
   );
};

export default RootLayout;
