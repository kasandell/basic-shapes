import { Metadata } from 'next';
import Footer from '@/components/ui/Footer';
import Navbar from '@/components/ui/Navbar';
import { Toaster } from '@/components/ui/Toasts/toaster';
import { PropsWithChildren, Suspense } from 'react';
import { getURL } from '@/utils/helpers';
import 'styles/main.css';
import Head from 'next/head';
import { GoogleTagManager } from '@next/third-parties/google'


const title = 'Basic Shapes';
const description = 'Design wavetable synthesizers from text.';

export const metadata: Metadata = {
  metadataBase: new URL(getURL()),
  title: title,
  description: description,
  openGraph: {
    title: title,
    description: description
  }
};

export default async function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en">
    {process.env.NEXT_PUBLIC_ANALYTICS_ID && <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_ANALYTICS_ID}/>}
    <body className="bg-black h-auto">
    <Navbar />
    <main
      id="skip"
      className="h-auto min-h-[calc(100dvh-4rem)] md:min-h[calc(100dvh-5rem)]"
    >
      {children}
    </main>
    <Footer />
    <Suspense>
      <Toaster />
    </Suspense>
    </body>
    </html>
  );
}
