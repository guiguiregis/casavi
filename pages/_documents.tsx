import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

const Document = () => {
  return (
    <Html style={{ scrollBehavior: "smooth" }}>
      <Head>
        {/* eslint-disable-next-line @next/next/inline-script-id */}
        {/* <Script
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            window.markerConfig = {
              destination: '63ffce9ca0fbb524108b4c82', 
              source: 'snippet'
            };
            !function(e,r,a){if(!e.__Marker){e.__Marker={};var t=[],n={__cs:t};["show","hide","isVisible","capture","cancelCapture","unload","reload","isExtensionInstalled","setReporter","setCustomData","on","off"].forEach(function(e){n[e]=function(){var r=Array.prototype.slice.call(arguments);r.unshift(e),t.push(r)}}),e.Marker=n;var s=r.createElement("script");s.async=1,s.src="https://edge.marker.io/latest/shim.js";var i=r.getElementsByTagName("script")[0];i.parentNode.insertBefore(s,i)}}(window,document);          `,
          }}
        /> */}
        {/* eslint-disable-next-line @next/next/inline-script-id */}
        {/* <Script
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              ! function(e, n, t, i, o, c, s, a) {
                  e.TrackingSystemObject = "r", (s = n.createElement(t)).async = 1, s.src = "https://cdn.refersion.com/refersion.js", s.onload = function() {
                      r.pubKey = "pub_479e7db89a840d29ee05", r.settings.fp_off = 1;
                      r.initializeXDLS().then(() => {
                          r.launchDefault()
                      })
                  }, (a = n.getElementsByTagName(t)[0]).parentNode.insertBefore(s, a)
              }(window, document, "script");
              function SendTrackingToRefersion(checkout_token) {
                  const rfsn = {
                      cart: checkout_token,
                      id: localStorage.getItem("rfsn_v4_id"),
                      url: window.location.href,
                      aid: localStorage.getItem("rfsn_v4_aid"),
                      cs: localStorage.getItem("rfsn_v4_cs")
                  };
                  r.sendCheckoutEvent(rfsn.cart, rfsn.id, rfsn.url, rfsn.aid, rfsn.cs);
              }
            `,
          }}
        /> */}
      </Head>

      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
