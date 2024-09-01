// pages/_app.tsx
import * as React from "react";
import type { AppProps } from "next/app";
import Head from "next/head";
import LeftNavBar from "../src/app/components/LeftNavBar";
import HeaderV2 from "@/app/components/HeaderV2";
import { AuthProvider } from "@/app/contexts/AuthContext";
import { useRouter } from "next/router";
import { useMediaQuery } from "@mui/material";
import { SearchProvider } from "@/app/contexts/SearchContext";
import { GoogleMapsProvider } from "@/app/contexts/GoogleMapsProvider";
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";
import { withPageLayout } from "lib/withPageLayout";

function MyApp({ Component, pageProps }: AppProps) {
  const matches = useMediaQuery("(max-width:950px)");
  const router = useRouter();

  return (
    <AuthProvider>
      <GoogleMapsProvider>
        <SearchProvider>
          {/* <Head>
          <title>Casavi test</title>
          <meta name="viewport" content="initial-scale=1, width=device-width" />
        </Head> */}
        
          { pageProps.layout &&
            <><LeftNavBar layout={pageProps.layout} /><HeaderV2 layout={pageProps.layout} /></>
          }
          <main
            style={{
              marginLeft: matches
                ? 0
                : !router.asPath.includes("property") &&
                  !router.asPath.includes("review") &&
                  !router.asPath.includes("/profile") &&
                  !router.asPath.includes("/account-settings") &&
                  !router.asPath.includes("/account-listings")
                ? 80
                : 0,
            }}
          >
            {" "}
            {/* Add padding equal to the drawer width */}
            <Component {...pageProps} />
          </main>
        </SearchProvider>
      </GoogleMapsProvider>
    </AuthProvider>
  );
}

export default MyApp;
