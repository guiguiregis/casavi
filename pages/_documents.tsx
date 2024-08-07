import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

const Document = () => {
  return (
    <Html style={{ scrollBehavior: "smooth" }}>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
