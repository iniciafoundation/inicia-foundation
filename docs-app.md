# INICIA app (PWA + Android + iOS)

## PWA (already in the site)
`client/public/manifest.webmanifest`, `client/public/sw.js`, registered in `client/src/main.tsx` (production only).

## Native wrapper (Capacitor)
Config: `capacitor.config.ts` — appId `org.iniciafoundation.app`. v1 loads the live site (https://iniciafoundation.org) inside the app.
Projects: `android/` (Android Studio) and `ios/` (Xcode, needs a Mac).

Requires Node >= 24 for the Capacitor CLI.

    pnpm install
    npx cap sync          # after changing plugins or config
    npx cap open android  # build AAB in Android Studio (Build > Generate Signed Bundle)
    npx cap open ios      # on a Mac: Xcode > Product > Archive

## Before publishing in the stores (pending)
- Developer accounts: Apple (organization, D-U-N-S, fee waiver requested) and Google Play (organization, 25 USD one-off).
- App icons and splash from the INICIA logo (currently Capacitor defaults): generate with `@capacitor/assets`.
- Age rating 18+ at first (no under-18 accounts). Privacy policy URL and data-safety forms.
- Native value for store review (Apple guideline 4.2): QR scanner for offline quests, push notifications, personal account.
