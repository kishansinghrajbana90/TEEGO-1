3 GOTIYAN - ANDROID PROJECT (AdMob banner ke saath)
=================================================
Package name : com.gotiyan.game
AdMob App ID : ca-app-pub-2444811415347255~2050102621
Banner Ad ID : ca-app-pub-2444811415347255/9064792487

PEHLE INSTALL KARO
  - Node.js (LTS)
  - Android Studio (isme Android SDK aur JDK aa jaata hai)

BUILD KE STEPS
  1. Is folder me terminal kholo aur chalao:   npm install
  2. Phir:                                      npx cap sync android
  3. Android Studio me kholo:                   npx cap open android
  4. Gradle sync poora hone do, phir phone par Run dabao (USB debugging on).

TEST ADS vs REAL ADS  (bahut zaroori)
  - File www/ads.js me  ADS_TESTING = true  hai. Isse sirf Google ke TEST ads dikhte hain.
  - Apne asli ads par kabhi khud click mat karo, warna AdMob account ban ho sakta hai.
  - Sirf final build (jo log install karenge) se pehle  ADS_TESTING = false  karo,
    phir  npx cap sync android  chalao aur dobara build karo.
  - Naye ad unit par asli ads aane me kuch ghante lag sakte hain.

GAME ME BADLAV
  - Game ka code www/index.html me hai. Badalne ke baad  npx cap sync android  chalao.

SIGNED RELEASE (AAB ya APK)
  - Android Studio: Build > Generate Signed App Bundle / APK. Apni keystore banao
    aur use backup rakho (iske bina update nahi de paoge).

DHYAN RAKHO
  - Website / description / Terms me "No ads" likha ho to use badlo.
  - Privacy policy me AdMob (advertising ID) ka zikr hona chahiye.
  - EU/UK users ke liye consent form code me already laga hai (Google UMP).
