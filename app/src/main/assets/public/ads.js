/* AdMob banner for 3 Gotiyan (Capacitor). Works only inside the Android app. */
const ADMOB_BANNER_ID = "ca-app-pub-2444811415347255/9064792487";
// Keep TRUE while developing and testing: Google test ads are shown.
// Set to FALSE only in the final build you publish. Never tap your own real ads.
const ADS_TESTING = true;

(async () => {
  const AdMob = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.AdMob;
  if (!AdMob) return; // normal browser: no ads, game still works
  try {
    // Consent form for EU/UK users (Google UMP), shown only when required
    const info = await AdMob.requestConsentInfo();
    if (info.isConsentFormAvailable && info.status === "REQUIRED") await AdMob.showConsentForm();
  } catch (e) { /* continue without the form */ }
  try {
    await AdMob.initialize({ initializeForTesting: ADS_TESTING, maxAdContentRating: "General" });
    AdMob.addListener("bannerAdSizeChanged", (size) => {
      document.documentElement.style.setProperty("--ad-h", (size && size.height ? size.height : 0) + "px");
    });
    await AdMob.showBanner({
      adId: ADMOB_BANNER_ID,
      adSize: "ADAPTIVE_BANNER",
      position: "BOTTOM_CENTER",
      margin: 0,
      isTesting: ADS_TESTING
    });
  } catch (e) { /* ads are optional: never break the game */ }
})();
