# Widget Bridge example

The example saves a string from the Capacitor app and shows it in a home-screen widget. It also provides controls for refreshing that widget, pinning it on Android, and listing configured widgets on iOS.

## Build and sync

Use Node.js 24 or later. Run these commands from the repository root.

```bash
npm ci
npm run build
cd example-app
npm ci
npm run build
npx cap sync
```

The example installs a packed copy of the local plugin. When plugin code changes, build it again from the root, run `npm ci` in `example-app`, and sync again.

## Run on a device

- **iOS 17 or later.** Use Xcode 27 or later. Run `npx cap open ios` from `example-app` and launch the **App** scheme. For hardware testing, select a signing team and configure the same App Group in the app and widget extension targets. If you change the App Group ID, update it in the Swift widget and JavaScript demo as well. Add **Text-Widget** from the home-screen widget gallery.
- **Android API 26 or later.** Use Android Studio 2026.1.4 or later and Android SDK 37. Run `npx cap open android` from `example-app` and launch the app. Add the widget from the launcher or use **Pin widget** on a launcher that supports pin requests.

Save a text value, check it on the home screen, then load it back in the app. **Refresh text widget** requests a refresh for that provider only. Remove the value and check that the widget returns to its placeholder text. The operating system controls refresh timing.

To build the Android release with R8, run `./gradlew :app:assembleRelease` from `example-app/android`. Sign the resulting APK locally to install it.

`npm start` in `example-app` previews the interface in a browser. The widget controls are enabled on iOS and Android.
