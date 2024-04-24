// pages/_app.tsx
import * as React from 'react';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import LeftNavBar from '../src/app/components/LeftNavBar';
import HeaderV2 from '@/app/components/HeaderV2';
import { AuthProvider } from '@/app/contexts/AuthContext';
import { useRouter } from 'next/router';

export default function MyApp({ Component, pageProps }: AppProps) {
  
  return (
    <AuthProvider>
      <Head>
        <title>Casavi</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
      </Head>
      <LeftNavBar />
      <HeaderV2 />
      <main 
      style={{ marginLeft: 80}}
      > {/* Add padding equal to the drawer width */}
        <Component {...pageProps} />
      </main>
    </AuthProvider>
  );
}
