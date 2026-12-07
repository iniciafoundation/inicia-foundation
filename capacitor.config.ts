import type { CapacitorConfig } from "@capacitor/cli";

// Native wrapper (Android + iOS) of iniciafoundation.org.
// v1 loads the live site inside the app so content, forms and server functions always work
// and stay up to date. Native features (QR scanner, push notifications) are added on top.
const config: CapacitorConfig = {
  appId: "org.iniciafoundation.app",
  appName: "INICIA Foundation",
  webDir: "dist/public",
  server: {
    url: "https://iniciafoundation.org/?source=app",
    cleartext: false,
    allowNavigation: ["iniciafoundation.org", "*.iniciafoundation.org"],
  },
  backgroundColor: "#060A12",
  ios: { contentInset: "automatic" },
  android: { allowMixedContent: false },
  plugins: {
    SplashScreen: { launchShowDuration: 1200, backgroundColor: "#060A12", showSpinner: false },
  },
};

export default config;
