// lib/withPageLayout.tsx
import { client } from "lib/sanity.client";
import { pageLayoutQuery } from "helpers/queries/pageLayoutQuery";

export const withPageLayout = (WrappedComponent: any) => {
  const HOC = (props:any) => <WrappedComponent {...props} />;

  HOC.getInitialProps = async (appContext:any) => {
    const pageLayout = await client.fetch(pageLayoutQuery);

    let appProps = {};
    if (WrappedComponent.getInitialProps) {
      appProps = await WrappedComponent.getInitialProps(appContext);
    }

    return { ...appProps, pageLayout };
  };

  return HOC;
};
