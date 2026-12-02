# 📦 capacitor-widget-bridge

[![npm](https://img.shields.io/npm/v/capacitor-widget-bridge)](https://www.npmjs.com/package/capacitor-widget-bridge)
[![bundle size](https://img.shields.io/bundlephobia/minzip/capacitor-widget-bridge)](https://bundlephobia.com/result?p=capacitor-widget-bridge)
[![License: MIT](https://img.shields.io/npm/l/capacitor-widget-bridge)](./LICENSE)
[![Platforms](https://img.shields.io/badge/platforms-iOS%20%7C%20Android-orange)](#-platform-setup)
[![Capacitor](https://img.shields.io/badge/capacitor-9.x-blue)](https://capacitorjs.com/)

A Capacitor plugin to interact with WidgetKit (iOS) and App Widgets (Android).
Store strings that your app and its widgets can read, then request a widget refresh from your Capacitor app.

## 🎬 Demo

<div style="display: flex; gap: 20px; align-items: center; justify-content: center;">
  <img src="iosdemo.gif" alt="iOS Example Demo" width="25%" />
  <img src="androiddemo.gif" alt="Android Example Demo" width="25%" />
</div>

## 🚀 Install

| Capacitor | Plugin | Minimum versions |
| --- | --- | --- |
| 9.x | `capacitor-widget-bridge@^9` | iOS 16, Android 8 (API 26) |
| 8.x | `capacitor-widget-bridge@^8` | iOS 15, Android 7 (API 24) |

Capacitor 9 requires Node.js 24 or later, Xcode 27 or later for iOS, and Android SDK 37 for Android builds. [Capacitor 9 upgrade guide](https://capacitorjs.com/docs/updating/9-0)

```bash
npm install capacitor-widget-bridge@^9
npx cap sync
```

When upgrading an existing app, migrate it to Capacitor 9 first, then update the plugin and sync both native projects. Keep using the same App Group or SharedPreferences file name and keys to read data saved by the previous version. See the [changelog](./CHANGELOG.md) for the plugin changes.

## 📱 Platform Setup

### iOS

1. Create a WidgetKit extension and enable the same App Group for the app and widget targets in Xcode.
2. Pass the App Group ID as `group` in JavaScript and read the value with `UserDefaults(suiteName:)` in the widget.
3. Call `reloadAllTimelines()` after saving data, or call `reloadTimelines({ ofKind })` with the WidgetKit kind for a single widget.

The plugin supports Swift Package Manager and includes a privacy manifest for shared App Group defaults. If your widget extension reads those defaults directly, include the required-reason declaration in the extension's privacy manifest too. See the [example widget](./example-app/ios/App/ExampleWidget) and [Apple’s required-reason API documentation](https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api).

### Android

1. Create your `AppWidgetProvider` classes and declare them as receivers in `AndroidManifest.xml`.
2. Register their fully qualified class names before calling `reloadAllTimelines()` or `requestWidget()`.

   ```ts
   import { Capacitor } from '@capacitor/core';
   import { WidgetBridgePlugin } from 'capacitor-widget-bridge';

   if (Capacitor.getPlatform() === 'android') {
     await WidgetBridgePlugin.setRegisteredWidgets({
       widgets: ['com.example.plugin.MyWidget'],
     });
   }
   ```

3. Read the value from `getSharedPreferences(group, Context.MODE_PRIVATE)` in your widget using the same `group` and `key` as in JavaScript.
4. Call `reloadAllTimelines()` after writing, or pass the provider’s fully qualified class name to `reloadTimelines({ ofKind })`. On supported launchers, `requestWidget()` opens a pin request for the first registered provider.

The package ships R8 consumer rules that preserve `AppWidgetProvider` class names used by JavaScript.

### Write and refresh

```ts
import { WidgetBridgePlugin } from 'capacitor-widget-bridge';

// Use your App Group ID on iOS and the matching SharedPreferences name on Android.
const group = 'group.your.bundle.id';
const { results: saved } = await WidgetBridgePlugin.setItem({ group, key: 'widgetText', value: 'Hello, widget!' });
if (saved) {
  await WidgetBridgePlugin.reloadAllTimelines();
}
```

See the [example app](./example-app/README.md) for a runnable demo on both platforms.

## 📘 API

<docgen-index>

* [`getItem(...)`](#getitem)
* [`setItem(...)`](#setitem)
* [`removeItem(...)`](#removeitem)
* [`reloadAllTimelines()`](#reloadalltimelines)
* [`reloadTimelines(...)`](#reloadtimelines)
* [`setRegisteredWidgets(...)`](#setregisteredwidgets)
* [`getCurrentConfigurations()`](#getcurrentconfigurations)
* [`requestWidget()`](#requestwidget)
* [Interfaces](#interfaces)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### getItem(...)

```typescript
getItem(options: UserDefaultsOptions) => Promise<DataResults<any>>
```

Reads the stored string for the specified key. If the key is missing, iOS returns
`results: null` and Android omits `results`.

- iOS: Uses UserDefaults with app group support.
- Android: Uses SharedPreferences with private app storage.

| Param         | Type                                                                |
| ------------- | ------------------------------------------------------------------- |
| **`options`** | <code><a href="#userdefaultsoptions">UserDefaultsOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;any&gt;&gt;</code>

**Since:** 7.0.0

--------------------


### setItem(...)

```typescript
setItem(options: UserDefaultsOptions) => Promise<DataResults<boolean>>
```

Sets the value to the user’s defaults/shared preferences associated with the specified key.

- iOS: Uses UserDefaults with app group support.
- Android: Uses SharedPreferences with private app storage.

| Param         | Type                                                                |
| ------------- | ------------------------------------------------------------------- |
| **`options`** | <code><a href="#userdefaultsoptions">UserDefaultsOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;boolean&gt;&gt;</code>

**Since:** 7.0.0

--------------------


### removeItem(...)

```typescript
removeItem(options: UserDefaultsOptions) => Promise<DataResults<boolean>>
```

Removes the value from the user’s defaults/shared preferences associated with the specified key.

- iOS: Uses UserDefaults.
- Android: Uses SharedPreferences.

| Param         | Type                                                                |
| ------------- | ------------------------------------------------------------------- |
| **`options`** | <code><a href="#userdefaultsoptions">UserDefaultsOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;boolean&gt;&gt;</code>

**Since:** 7.0.0

--------------------


### reloadAllTimelines()

```typescript
reloadAllTimelines() => Promise<DataResults<boolean>>
```

Requests a refresh for all configured widgets in the app. The OS schedules the update.

- iOS: Triggers WidgetCenter reload.
- Android: Triggers AppWidgetManager update using registered widget class names.

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;boolean&gt;&gt;</code>

**Since:** 7.0.0

--------------------


### reloadTimelines(...)

```typescript
reloadTimelines(options: TimelinesOptions) => Promise<DataResults<boolean>>
```

Reloads timelines for all widgets of a specified kind.

- iOS: Triggers reload of specific widget kind.
- Android: Takes the fully qualified class name of the widget provider.

| Param         | Type                                                          |
| ------------- | ------------------------------------------------------------- |
| **`options`** | <code><a href="#timelinesoptions">TimelinesOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;boolean&gt;&gt;</code>

**Since:** 7.0.0

--------------------


### setRegisteredWidgets(...)

```typescript
setRegisteredWidgets(options: RegisteredWidgetsOptions) => Promise<DataResults<boolean>>
```

Registers widget provider class names for dynamic timeline updates on Android.

- Android: Used by `reloadAllTimelines` and `requestWidget`.

| Param         | Type                                                                          |
| ------------- | ----------------------------------------------------------------------------- |
| **`options`** | <code><a href="#registeredwidgetsoptions">RegisteredWidgetsOptions</a></code> |

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;boolean&gt;&gt;</code>

**Since:** 7.0.0

--------------------


### getCurrentConfigurations()

```typescript
getCurrentConfigurations() => Promise<DataResults<any>>
```

Retrieves current widget configurations.

- iOS: Returns active widget info via WidgetCenter.
- Android: Returns `"not supported"`.

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;any&gt;&gt;</code>

**Since:** 7.0.0

--------------------


### requestWidget()

```typescript
requestWidget() => Promise<DataResults<boolean>>
```

Requests the user to pin the widget to their home screen.

On supported Android launchers, prompts the user to add the first registered widget.

**Returns:** <code>Promise&lt;<a href="#dataresults">DataResults</a>&lt;boolean&gt;&gt;</code>

**Since:** 8.1.0

--------------------


### Interfaces


#### DataResults

| Prop          | Type           | Description                             | Since |
| ------------- | -------------- | --------------------------------------- | ----- |
| **`results`** | <code>T</code> | Holds response results from native code | 7.0.0 |


#### UserDefaultsOptions

| Prop        | Type                | Description                                                      | Since |
| ----------- | ------------------- | ---------------------------------------------------------------- | ----- |
| **`key`**   | <code>string</code> | The key whose value to retrieve from storage.                    | 7.0.0 |
| **`group`** | <code>string</code> | iOS App Group identifier or Android SharedPreferences file name. | 7.0.0 |
| **`value`** | <code>string</code> | The string to store. Required by `setItem`.                      | 7.0.0 |


#### TimelinesOptions

| Prop         | Type                | Description                                                                                | Since |
| ------------ | ------------------- | ------------------------------------------------------------------------------------------ | ----- |
| **`ofKind`** | <code>string</code> | The WidgetKit kind on iOS, or the widget provider's fully qualified class name on Android. | 7.0.0 |


#### RegisteredWidgetsOptions

| Prop          | Type                  | Description                                                     | Since |
| ------------- | --------------------- | --------------------------------------------------------------- | ----- |
| **`widgets`** | <code>string[]</code> | Fully qualified class names of widgets to register for updates. | 7.0.0 |

</docgen-api>

## Credits

The iOS bridge was inspired by [capacitor-widgetsbridge-plugin](https://github.com/0xn33t/capacitor-widgetsbridge-plugin) by [0xn33t](https://github.com/0xn33t).
