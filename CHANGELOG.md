# Changelog

## [9.0.0]

### Breaking changes

- Require Capacitor 9, iOS 16 or later, and Android API 26 or later.
- Update Android builds to SDK 37, Android Gradle Plugin 9.4.1, and Gradle 9.8.2.
- Move the iOS Swift package to the source-based Capacitor package. Build iOS projects with Xcode 27 or later.

### Changes

- Preserve Android widget provider class names in R8 builds so JavaScript can still refresh and pin widgets by name.
- Return the Android launcher's reported result from the widget pin request.
- Modernize the Swift implementation and include the privacy manifest declaration for UserDefaults shared within an App Group.
- Upgrade the example app to Capacitor 9 and Vite 8. The iOS demo uses SwiftUI and Swift Package Manager, and the Android demo enables R8 for release builds. The demo exposes widget refresh, Android pinning, and iOS configuration listing.
- Update the development toolchain and validate the native example app on both platforms before npm publishing.

## [8.1.0] - 2026-03-03

- Add Capacitor 8 compatibility and Android widget pinning through `requestWidget()`.

[9.0.0]: https://github.com/kisimediaDE/capacitor-widget-bridge/compare/v8.1.0...v9.0.0
[8.1.0]: https://github.com/kisimediaDE/capacitor-widget-bridge/releases/tag/v8.1.0
