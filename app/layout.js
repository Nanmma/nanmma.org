import localFont from "next/font/local";
import "./globals.css";
import ErrorBoundary from '@/components/ErrorBoundary';
import { Analytics } from "@vercel/analytics/react"
import ScrollToHashElement from "@/components/ScrollToHashElement";

import { AuthContextProvider } from '@/context/AuthContext';
import { Toaster } from 'react-hot-toast';

// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
// const geistMono = localFont({
//   src: "./fonts/GeistMonoVF.woff",
//   variable: "--font-geist-mono",
//   weight: "100 900",
// });

const instrument = localFont({
  src: "./fonts/instrumentserif-regular.ttf",
  variable: "--font-instrument",
  weight: "100 900",
})


const romelio = localFont({
  src: "./fonts/Romelio.ttf",
  variable: "--font-romelio",
  weight: "100 900",
})

const amigoRegular = localFont({
  src: "./fonts/Hybi11AmigoRegular.ttf",
  variable: "--font-amigoRegular",
  weight: "100 900"
})

const amigoBold = localFont({
  src: "./fonts/Hybi11AmigoBold.ttf",
  variable: "--font-amigoBold",
  weight: "100 900"
})

const amigoLight = localFont({
  src: "./fonts/Hybi11AmigoLight.ttf",
  variable: "--font-amigoLight",
  weight: "100 900"
})

export const metadata = {
  title: "Nanmma",
  description: "Network of all Malayalee Muslim communities in North America",
  metadataBase: new URL('https://nanmma.org'),
  openGraph: {
    title: 'Nanmma',
    description: 'Network of all Malayalee Muslim communities in North America',
    url: 'https://nanmma.org',
    siteName: 'Nanmma',
    images: [
      {
        url: '/logo-bgwhite.png', // Using your existing logo temporarily
        width: 512,
        height: 512,
        alt: 'Nanmma - Malayalee Muslim Community',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nanmma',
    description: 'Network of all Malayalee Muslim communities in North America',
    images: ['/logo-bgwhite.png'], // Using your existing logo temporarily
  },
  icons: {
    icon: '/nanmma-logo.png',
    shortcut: '/nanmma-logo.png',
    apple: '/nanmma-logo.png',
  },
  manifest: '/manifest.json',
  themeColor: '#ffffff',
  viewport: 'width=device-width, initial-scale=1.0',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>

      <body className={`${romelio.variable} ${amigoRegular.variable} ${instrument.variable} ${amigoLight.variable} ${amigoBold.variable} antialiased`}>
        <ScrollToHashElement />
        <ErrorBoundary>
          <AuthContextProvider>
            {children}
            <Analytics />
            <Toaster position="bottom-center" />
          </AuthContextProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}

// className={`${geistSans.variable} ${geistMono.variable} antialiased`}
